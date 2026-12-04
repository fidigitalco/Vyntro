"""Users, linked identities and sessions."""

from datetime import timedelta
from typing import Any

from fastapi import Depends, Header
from sqlalchemy import delete, select, update
from sqlalchemy.orm import Session

from .config import get_settings
from .db import get_db, utcnow
from .errors import ApiProblem
from .models import AiUsage, Identity, OneTimeToken, RefreshToken, User
from .providers import ProviderIdentity
from .security import create_access_token, decode_access_token, hash_token, random_token


def user_json(user: User, provider: str) -> dict[str, Any]:
    return {"id": user.id, "email": user.email, "provider": provider, "name": user.name}


def issue_session(db: Session, user: User, provider: str) -> dict[str, Any]:
    access, exp = create_access_token(user.id, provider)
    refresh = random_token()
    db.add(
        RefreshToken(
            user_id=user.id,
            token_hash=hash_token(refresh),
            provider=provider,
            expires_at=utcnow() + timedelta(days=get_settings().refresh_token_ttl_days),
        )
    )
    db.commit()
    return {
        "access_token": access,
        "token_type": "bearer",
        "expires_at": exp,
        "refresh_token": refresh,
        "user": user_json(user, provider),
    }


def refresh_session(db: Session, refresh_token: str) -> dict[str, Any]:
    """Rotates the refresh token. A reused (already rotated) token revokes every session of that user."""
    row = db.scalar(select(RefreshToken).where(RefreshToken.token_hash == hash_token(refresh_token)))
    now = utcnow()
    if row is None:
        raise ApiProblem(401, "invalid_grant", "Session expired. Sign in again.")
    if row.revoked_at is not None:
        # Reuse of a token rotated more than a few seconds ago looks like theft: end all sessions.
        # (Inside the grace period it is most likely the app retrying after a lost response.)
        if row.revoked_at > now - timedelta(seconds=30):
            raise ApiProblem(401, "invalid_grant", "Session expired. Sign in again.")
        db.execute(update(RefreshToken).where(RefreshToken.user_id == row.user_id, RefreshToken.revoked_at.is_(None)).values(revoked_at=now))
        db.commit()
        raise ApiProblem(401, "invalid_grant", "Session expired. Sign in again.")
    if row.expires_at < now:
        raise ApiProblem(401, "invalid_grant", "Session expired. Sign in again.")
    # Conditional update: of two concurrent refreshes with the same token only one wins.
    won = db.execute(
        update(RefreshToken).where(RefreshToken.id == row.id, RefreshToken.revoked_at.is_(None)).values(revoked_at=now)
    ).rowcount
    if not won:
        db.rollback()
        raise ApiProblem(401, "invalid_grant", "Session expired. Sign in again.")
    user = db.get(User, row.user_id)
    if user is None:
        db.commit()
        raise ApiProblem(401, "invalid_grant", "Session expired. Sign in again.")
    return issue_session(db, user, row.provider)


def revoke_refresh_token(db: Session, refresh_token: str) -> None:
    db.execute(
        update(RefreshToken)
        .where(RefreshToken.token_hash == hash_token(refresh_token), RefreshToken.revoked_at.is_(None))
        .values(revoked_at=utcnow())
    )
    db.commit()


def revoke_all_sessions(db: Session, user_id: str) -> None:
    db.execute(update(RefreshToken).where(RefreshToken.user_id == user_id, RefreshToken.revoked_at.is_(None)).values(revoked_at=utcnow()))


def upsert_provider_user(db: Session, ident: ProviderIdentity, name: str | None = None) -> tuple[User, Identity]:
    """Finds or creates the user for an Apple/Google identity.

    An identity is linked to an existing account with the same email only when
    the provider says the email is verified. If that account's email was never
    verified (someone signed up with it but never confirmed), its password is
    removed: whoever set it never proved they own the inbox.
    """
    identity = db.scalar(select(Identity).where(Identity.provider == ident.provider, Identity.subject == ident.subject))
    if identity is not None:
        user = db.get(User, identity.user_id)
        assert user is not None
    else:
        user = None
        if ident.email and ident.email_verified:
            user = db.scalar(select(User).where(User.email == ident.email))
            if user is not None and not user.email_verified:
                user.password_hash = None
                user.email_verified = True
                revoke_all_sessions(db, user.id)
        if user is None:
            email_free = ident.email and db.scalar(select(User.id).where(User.email == ident.email)) is None
            user = User(
                email=ident.email if email_free else None,
                email_verified=bool(email_free and ident.email_verified),
            )
            db.add(user)
            db.flush()
        identity = Identity(user_id=user.id, provider=ident.provider, subject=ident.subject, email=ident.email)
        db.add(identity)
    display = (name or ident.name or "").strip()[:200]
    if display and not user.name:
        user.name = display
    db.flush()
    return user, identity


def delete_user(db: Session, user_id: str) -> None:
    for model in (AiUsage, OneTimeToken, RefreshToken, Identity):
        db.execute(delete(model).where(model.user_id == user_id))  # type: ignore[attr-defined]
    db.execute(delete(User).where(User.id == user_id))
    db.commit()


# ---------- Dependencies ----------

class AuthedUser:
    def __init__(self, user: User, provider: str) -> None:
        self.user = user
        self.provider = provider


def current_user(authorization: str | None = Header(default=None), db: Session = Depends(get_db)) -> AuthedUser:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise ApiProblem(401, "unauthorized", "Sign in required.")
    claims = decode_access_token(authorization[7:].strip())
    if claims is None:
        raise ApiProblem(401, "unauthorized", "Session expired.")
    user = db.get(User, claims["sub"])
    if user is None:
        raise ApiProblem(401, "unauthorized", "Account not found.")
    return AuthedUser(user, str(claims.get("prv", "email")))
