"""Sign-in: email + password, Sign in with Apple, Google, sessions."""

import json
import re
from datetime import timedelta
from typing import Annotated, Any, Literal
from urllib.parse import urlencode, urlsplit

from fastapi import APIRouter, BackgroundTasks, Depends, Form, Query, Request
from fastapi.responses import HTMLResponse, RedirectResponse
from pydantic import BaseModel, Field
from sqlalchemy import select, update
from sqlalchemy.orm import Session

from .. import pages
from ..accounts import issue_session, refresh_session, revoke_all_sessions, revoke_refresh_token, upsert_provider_user
from ..config import get_settings
from ..db import get_db, utcnow
from ..emailer import send_link_email
from ..errors import ApiProblem
from ..models import Identity, OneTimeToken, User
from ..providers import (
    ProviderIdentity,
    apple_exchange_code,
    google_exchange_code,
    verify_apple_token,
    verify_google_token,
)
from ..security import (
    MAX_PASSWORD,
    MIN_PASSWORD,
    encrypt,
    hash_password,
    hash_token,
    pkce_challenge,
    random_token,
    sha256_hex,
    sign_state,
    verify_password,
    verify_state,
)
from ..store import client_ip, limit

router = APIRouter(prefix="/v1/auth", tags=["auth"])

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
VERIFY_HOURS = 48
RESET_HOURS = 2
AUTH_CODE_MINUTES = 5

Lang = Literal["en", "ru", "az", "tr", "es", "pt", "fr", "de", "it", "pl", "uk", "id", "zh", "ja", "ko", "hi"]


def _email(raw: str) -> str:
    email = raw.strip().lower()
    if len(email) > 320 or not EMAIL_RE.match(email):
        raise ApiProblem(400, "email_invalid", "Enter a valid email address.")
    return email


def _check_password(pw: str) -> None:
    if len(pw) < MIN_PASSWORD or len(pw) > MAX_PASSWORD:
        raise ApiProblem(400, "weak_password", f"The password must have {MIN_PASSWORD} to {MAX_PASSWORD} characters.")


def _new_one_time(db: Session, user_id: str, purpose: str, ttl: timedelta, data: dict[str, Any] | None = None) -> str:
    token = random_token()
    db.add(OneTimeToken(user_id=user_id, purpose=purpose, token_hash=hash_token(token), data=data or {}, expires_at=utcnow() + ttl))
    return token


def _take_one_time(db: Session, token: str, purpose: str) -> OneTimeToken | None:
    """Marks a one-time token used and returns it, or None if unknown, used or expired."""
    row = db.scalar(select(OneTimeToken).where(OneTimeToken.token_hash == hash_token(token), OneTimeToken.purpose == purpose))
    if row is None or row.used_at is not None or row.expires_at < utcnow():
        return None
    won = db.execute(
        update(OneTimeToken).where(OneTimeToken.id == row.id, OneTimeToken.used_at.is_(None)).values(used_at=utcnow())
    ).rowcount
    return row if won else None


def _send_verification(db: Session, bg: BackgroundTasks, user: User, lang: str | None) -> None:
    # Bound to the current password hash: if someone signs up again with this
    # email and another password, links sent before stop working.
    token = _new_one_time(db, user.id, "verify_email", timedelta(hours=VERIFY_HOURS), {"pw": sha256_hex(user.password_hash or "")[:16], "lang": lang})
    db.commit()
    link = f"{get_settings().public_url}/v1/auth/verify-email?{urlencode({'token': token, 'lang': lang or 'en'})}"
    assert user.email
    bg.add_task(send_link_email, user.email, "verify", link, lang, VERIFY_HOURS)


@router.get("/providers")
def providers() -> dict[str, bool]:
    """Which sign-in methods this server has set up, so the app hides the others."""
    s = get_settings()
    return {"email": True, "apple": bool(s.apple_audiences), "appleWeb": bool(s.apple_services_id), "google": s.google_configured}


# ---------- Email + password ----------

class SignUpBody(BaseModel):
    email: str = Field(max_length=320)
    password: str = Field(max_length=MAX_PASSWORD)
    name: str | None = Field(default=None, max_length=200)
    lang: Lang | None = None


@router.post("/signup")
def sign_up(body: SignUpBody, request: Request, bg: BackgroundTasks, db: Session = Depends(get_db)) -> dict[str, Any]:
    limit("signup", client_ip(request), 10, 3600)
    email = _email(body.email)
    _check_password(body.password)
    s = get_settings()
    user = db.scalar(select(User).where(User.email == email))
    if user is not None and (user.email_verified or not s.require_email_verification):
        raise ApiProblem(409, "user_already_exists", "An account with this email already exists.")
    if user is None:
        user = User(email=email)
        db.add(user)
    # An unconfirmed account can be signed up again: the newest password wins,
    # and only a link sent after it can confirm the email.
    user.password_hash = hash_password(body.password)
    if body.name and body.name.strip():
        user.name = body.name.strip()[:200]
    db.flush()
    if s.require_email_verification:
        limit("verify-mail", email, 5, 3600)
        _send_verification(db, bg, user, body.lang)
        return {"status": "confirmEmail"}
    return {"status": "signedIn", "session": issue_session(db, user, "email")}


class SignInBody(BaseModel):
    email: str = Field(max_length=320)
    password: str = Field(max_length=MAX_PASSWORD)


@router.post("/login")
def sign_in(body: SignInBody, request: Request, db: Session = Depends(get_db)) -> dict[str, Any]:
    ip = client_ip(request)
    email = _email(body.email)
    limit("login-ip", ip, 50, 300)
    limit("login-email", email, 10, 300)
    user = db.scalar(select(User).where(User.email == email))
    if not verify_password(user.password_hash if user else None, body.password) or user is None:
        raise ApiProblem(400, "invalid_credentials", "Wrong email or password.")
    if get_settings().require_email_verification and not user.email_verified:
        raise ApiProblem(403, "email_not_confirmed", "Confirm your email first.")
    return issue_session(db, user, "email")


class ForgotBody(BaseModel):
    email: str = Field(max_length=320)
    lang: Lang | None = None


@router.post("/password/forgot")
def forgot_password(body: ForgotBody, request: Request, bg: BackgroundTasks, db: Session = Depends(get_db)) -> dict[str, Any]:
    """Always answers the same way, so it can't be used to find out which emails have accounts."""
    email = _email(body.email)
    limit("forgot-ip", client_ip(request), 20, 3600)
    limit("forgot-email", email, 5, 3600)
    user = db.scalar(select(User).where(User.email == email))
    if user is not None:
        token = _new_one_time(db, user.id, "reset_password", timedelta(hours=RESET_HOURS))
        db.commit()
        link = f"{get_settings().public_url}/v1/auth/password/reset?{urlencode({'token': token, 'lang': body.lang or 'en'})}"
        bg.add_task(send_link_email, email, "reset", link, body.lang, RESET_HOURS)
    return {}


@router.get("/verify-email", response_class=HTMLResponse)
def verify_email(token: str = Query(max_length=200), lang: str | None = None, db: Session = Depends(get_db)) -> HTMLResponse:
    row = _take_one_time(db, token, "verify_email")
    user = db.get(User, row.user_id) if row else None
    if row is None or user is None or row.data.get("pw") != sha256_hex(user.password_hash or "")[:16]:
        db.rollback()
        return pages.message_page("invalid", lang, 400)
    user.email_verified = True
    db.commit()
    return pages.message_page("verified", lang)


@router.get("/password/reset", response_class=HTMLResponse)
def reset_form(token: str = Query(max_length=200), lang: str | None = None, db: Session = Depends(get_db)) -> HTMLResponse:
    row = db.scalar(select(OneTimeToken).where(OneTimeToken.token_hash == hash_token(token), OneTimeToken.purpose == "reset_password"))
    if row is None or row.used_at is not None or row.expires_at < utcnow():
        return pages.message_page("invalid", lang, 400)
    return pages.reset_form_page(token, lang)


@router.post("/password/reset", response_class=HTMLResponse)
def reset_password(
    token: Annotated[str, Form(max_length=200)],
    password: Annotated[str, Form(max_length=MAX_PASSWORD)],
    request: Request,
    lang: Annotated[str | None, Form()] = None,
    db: Session = Depends(get_db),
) -> HTMLResponse:
    limit("reset-ip", client_ip(request), 30, 3600)
    if len(password) < MIN_PASSWORD:
        return pages.reset_form_page(token, lang, error=True)
    row = _take_one_time(db, token, "reset_password")
    user = db.get(User, row.user_id) if row else None
    if row is None or user is None:
        db.rollback()
        return pages.message_page("invalid", lang, 400)
    user.password_hash = hash_password(password)
    # Following the link proves the user owns the inbox.
    user.email_verified = True
    revoke_all_sessions(db, user.id)
    db.commit()
    return pages.message_page("reset_done", lang)


# ---------- Sign in with Apple (native, iOS) ----------

class AppleBody(BaseModel):
    identity_token: str = Field(max_length=8000)
    # The raw nonce; the app sent its SHA-256 to Apple.
    nonce: str = Field(min_length=16, max_length=200)
    authorization_code: str | None = Field(default=None, max_length=2000)
    given_name: str | None = Field(default=None, max_length=100)
    family_name: str | None = Field(default=None, max_length=100)


def _keep_apple_token(identity: Identity, code: str | None, client_id: str) -> None:
    if not code:
        return
    refresh = apple_exchange_code(code, client_id)
    if refresh:
        identity.provider_token = encrypt(refresh)
        identity.provider_client_id = client_id


@router.post("/apple")
def sign_in_with_apple(body: AppleBody, request: Request, db: Session = Depends(get_db)) -> dict[str, Any]:
    limit("provider-ip", client_ip(request), 30, 300)
    ident = verify_apple_token(body.identity_token, sha256_hex(body.nonce))
    name = " ".join(p.strip() for p in (body.given_name, body.family_name) if p and p.strip()) or None
    user, identity = upsert_provider_user(db, ident, name)
    _keep_apple_token(identity, body.authorization_code, ident.audience)
    return issue_session(db, user, "apple")


# ---------- Browser sign-in (Google; Apple on Android) with PKCE ----------

def _check_app_redirect(uri: str) -> str:
    parts = urlsplit(uri)
    if parts.scheme not in get_settings().redirect_schemes or len(uri) > 500:
        raise ApiProblem(400, "invalid_redirect", "This redirect address is not allowed.")
    return uri


def _back_to_app(redirect_uri: str, params: dict[str, str]) -> RedirectResponse:
    sep = "&" if "?" in redirect_uri else "?"
    return RedirectResponse(f"{redirect_uri}{sep}{urlencode(params)}", status_code=302)


def _start_params(redirect_uri: str, code_challenge: str, code_challenge_method: str) -> None:
    _check_app_redirect(redirect_uri)
    if code_challenge_method != "S256" or not re.fullmatch(r"[A-Za-z0-9_-]{43,128}", code_challenge):
        raise ApiProblem(400, "invalid_request", "A PKCE S256 code challenge is required.")


def _finish_browser_sign_in(db: Session, state: dict[str, Any], ident: ProviderIdentity, name: str | None = None) -> RedirectResponse:
    user, identity = upsert_provider_user(db, ident, name)
    code = _new_one_time(
        db, user.id, "auth_code", timedelta(minutes=AUTH_CODE_MINUTES), {"challenge": state["c"], "provider": ident.provider}
    )
    db.commit()
    return _back_to_app(state["r"], {"code": code})


@router.get("/google/start")
def google_start(
    request: Request,
    redirect_uri: str = Query(max_length=500),
    code_challenge: str = Query(max_length=128),
    code_challenge_method: str = "S256",
) -> RedirectResponse:
    limit("oauth-start", client_ip(request), 30, 60)
    s = get_settings()
    if not s.google_configured:
        raise ApiProblem(503, "provider_not_configured", "Google sign-in is not configured on the server.")
    _start_params(redirect_uri, code_challenge, code_challenge_method)
    nonce = random_token(16)
    state = sign_state({"p": "google", "r": redirect_uri, "c": code_challenge, "n": nonce})
    query = urlencode(
        {
            "client_id": s.google_client_id,
            "redirect_uri": f"{s.public_url}/v1/auth/google/callback",
            "response_type": "code",
            "scope": "openid email profile",
            "state": state,
            "nonce": nonce,
            "prompt": "select_account",
        }
    )
    return RedirectResponse(f"https://accounts.google.com/o/oauth2/v2/auth?{query}", status_code=302)


@router.get("/google/callback", response_model=None)
def google_callback(
    state: str = Query(max_length=2000),
    code: str | None = Query(default=None, max_length=2000),
    error: str | None = Query(default=None, max_length=200),
    db: Session = Depends(get_db),
) -> RedirectResponse | HTMLResponse:
    st = verify_state(state)
    if st is None or st.get("p") != "google":
        return pages.message_page("error", None, 400)
    if error or not code:
        return _back_to_app(st["r"], {"error": error or "access_denied"})
    try:
        id_token = google_exchange_code(code, f"{get_settings().public_url}/v1/auth/google/callback")
        ident = verify_google_token(id_token, st["n"])
    except ApiProblem as e:
        return _back_to_app(st["r"], {"error": e.code})
    return _finish_browser_sign_in(db, st, ident)


@router.get("/apple/start")
def apple_start(
    request: Request,
    redirect_uri: str = Query(max_length=500),
    code_challenge: str = Query(max_length=128),
    code_challenge_method: str = "S256",
) -> RedirectResponse:
    limit("oauth-start", client_ip(request), 30, 60)
    s = get_settings()
    if not s.apple_services_id:
        raise ApiProblem(503, "provider_not_configured", "Apple web sign-in is not configured on the server.")
    _start_params(redirect_uri, code_challenge, code_challenge_method)
    nonce = random_token(16)
    state = sign_state({"p": "apple", "r": redirect_uri, "c": code_challenge, "n": nonce})
    query = urlencode(
        {
            "client_id": s.apple_services_id,
            "redirect_uri": f"{s.public_url}/v1/auth/apple/callback",
            "response_type": "code id_token",
            "response_mode": "form_post",
            "scope": "name email",
            "state": state,
            "nonce": nonce,
        }
    )
    return RedirectResponse(f"https://appleid.apple.com/auth/authorize?{query}", status_code=302)


@router.post("/apple/callback", response_model=None)
def apple_callback(
    state: Annotated[str, Form(max_length=2000)],
    code: Annotated[str | None, Form(max_length=2000)] = None,
    id_token: Annotated[str | None, Form(max_length=8000)] = None,
    user: Annotated[str | None, Form(max_length=2000)] = None,
    error: Annotated[str | None, Form(max_length=200)] = None,
    db: Session = Depends(get_db),
) -> RedirectResponse | HTMLResponse:
    st = verify_state(state)
    if st is None or st.get("p") != "apple":
        return pages.message_page("error", None, 400)
    if error or not id_token:
        return _back_to_app(st["r"], {"error": error or "access_denied"})
    try:
        ident = verify_apple_token(id_token, st["n"])
    except ApiProblem as e:
        return _back_to_app(st["r"], {"error": e.code})
    name = None
    if user:  # Apple sends the name only on the first sign-in.
        try:
            n = json.loads(user).get("name") or {}
            name = " ".join(x for x in (n.get("firstName"), n.get("lastName")) if isinstance(x, str) and x.strip()) or None
        except (ValueError, AttributeError):
            name = None
    resp = _finish_browser_sign_in(db, st, ident, name)
    if code:
        identity = db.scalar(select(Identity).where(Identity.provider == "apple", Identity.subject == ident.subject))
        if identity is not None:
            _keep_apple_token(identity, code, ident.audience)
            db.commit()
    # 303: the browser follows with GET, as a redirect after a form POST should.
    resp.status_code = 303
    return resp


# ---------- Tokens ----------

class TokenBody(BaseModel):
    grant_type: Literal["authorization_code", "refresh_token"]
    code: str | None = Field(default=None, max_length=200)
    code_verifier: str | None = Field(default=None, max_length=200)
    refresh_token: str | None = Field(default=None, max_length=200)


@router.post("/token")
def token(body: TokenBody, request: Request, db: Session = Depends(get_db)) -> dict[str, Any]:
    limit("token-ip", client_ip(request), 120, 60)
    if body.grant_type == "refresh_token":
        if not body.refresh_token:
            raise ApiProblem(400, "invalid_request", "refresh_token is required.")
        return refresh_session(db, body.refresh_token)
    if not body.code or not body.code_verifier:
        raise ApiProblem(400, "invalid_request", "code and code_verifier are required.")
    row = _take_one_time(db, body.code, "auth_code")
    if row is None or row.data.get("challenge") != pkce_challenge(body.code_verifier):
        db.rollback()
        raise ApiProblem(400, "invalid_grant", "Sign-in expired. Try again.")
    user = db.get(User, row.user_id)
    if user is None:
        db.rollback()
        raise ApiProblem(400, "invalid_grant", "Sign-in expired. Try again.")
    return issue_session(db, user, str(row.data.get("provider", "google")))


class LogoutBody(BaseModel):
    refresh_token: str = Field(max_length=200)


@router.post("/logout")
def logout(body: LogoutBody, db: Session = Depends(get_db)) -> dict[str, Any]:
    revoke_refresh_token(db, body.refresh_token)
    return {}
