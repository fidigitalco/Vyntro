"""Verifying Apple and Google identity tokens, and Apple's token endpoint."""

import logging
import time
from dataclasses import dataclass
from typing import Any

import httpx
import jwt
from jwt import PyJWKClient

from .config import get_settings
from .errors import ApiProblem

log = logging.getLogger("vyntro.providers")

APPLE_ISSUER = "https://appleid.apple.com"
GOOGLE_ISSUERS = ("https://accounts.google.com", "accounts.google.com")

_apple_jwks = PyJWKClient(f"{APPLE_ISSUER}/auth/keys", cache_keys=True, lifespan=3600)
_google_jwks = PyJWKClient("https://www.googleapis.com/oauth2/v3/certs", cache_keys=True, lifespan=3600)


@dataclass
class ProviderIdentity:
    provider: str
    subject: str
    email: str | None
    email_verified: bool
    name: str | None
    audience: str


def _truthy(v: Any) -> bool:
    return v is True or v == "true"


def _decode(token: str, jwks: PyJWKClient, audiences: list[str], issuers: tuple[str, ...] | str) -> dict[str, Any]:
    if not audiences:
        raise ApiProblem(503, "provider_not_configured", "This sign-in method is not configured on the server.")
    try:
        key = jwks.get_signing_key_from_jwt(token)
        return jwt.decode(token, key.key, algorithms=["RS256"], audience=audiences, issuer=issuers, leeway=60)
    except jwt.PyJWKClientError as e:
        log.warning("JWKS fetch failed: %s", e)
        raise ApiProblem(502, "provider_unavailable", "Could not reach the sign-in provider.") from e
    except jwt.PyJWTError as e:
        raise ApiProblem(401, "invalid_token", "The sign-in token is not valid.") from e


def verify_apple_token(identity_token: str, expected_nonce: str | None) -> ProviderIdentity:
    """expected_nonce is the token's `nonce` claim: the SHA-256 hex of the app's raw nonce
    for native sign-in, or the nonce sent in the authorize URL for web sign-in."""
    claims = _decode(identity_token, _apple_jwks, get_settings().apple_audiences, APPLE_ISSUER)
    if expected_nonce is not None and claims.get("nonce") != expected_nonce:
        raise ApiProblem(401, "invalid_token", "Nonce mismatch.")
    email = claims.get("email")
    return ProviderIdentity(
        provider="apple",
        subject=str(claims["sub"]),
        email=email.lower() if isinstance(email, str) else None,
        email_verified=_truthy(claims.get("email_verified")),
        name=None,
        audience=str(claims["aud"]),
    )


def verify_google_token(id_token: str, expected_nonce: str | None) -> ProviderIdentity:
    s = get_settings()
    claims = _decode(id_token, _google_jwks, [s.google_client_id] if s.google_client_id else [], GOOGLE_ISSUERS)
    if expected_nonce is not None and claims.get("nonce") != expected_nonce:
        raise ApiProblem(401, "invalid_token", "Nonce mismatch.")
    email = claims.get("email")
    return ProviderIdentity(
        provider="google",
        subject=str(claims["sub"]),
        email=email.lower() if isinstance(email, str) else None,
        email_verified=_truthy(claims.get("email_verified")),
        name=(claims.get("name") or claims.get("given_name") or None),
        audience=str(claims["aud"]),
    )


def google_exchange_code(code: str, redirect_uri: str) -> str:
    """Returns the id_token for an authorization code from Google's redirect."""
    s = get_settings()
    try:
        res = httpx.post(
            "https://oauth2.googleapis.com/token",
            data={
                "code": code,
                "client_id": s.google_client_id,
                "client_secret": s.google_client_secret,
                "redirect_uri": redirect_uri,
                "grant_type": "authorization_code",
            },
            timeout=15,
        )
    except httpx.HTTPError as e:
        raise ApiProblem(502, "provider_unavailable", "Could not reach Google.") from e
    if res.status_code != 200 or "id_token" not in res.json():
        log.warning("Google token exchange failed: %s %s", res.status_code, res.text[:300])
        raise ApiProblem(401, "invalid_grant", "Google sign-in failed.")
    return str(res.json()["id_token"])


# ---------- Apple token endpoint (needs the .p8 key) ----------

def _apple_client_secret(client_id: str) -> str:
    s = get_settings()
    now = int(time.time())
    return jwt.encode(
        {"iss": s.apple_team_id, "iat": now, "exp": now + 300, "aud": APPLE_ISSUER, "sub": client_id},
        s.apple_key,
        algorithm="ES256",
        headers={"kid": s.apple_key_id},
    )


def apple_exchange_code(code: str, client_id: str) -> str | None:
    """Exchanges the authorization code from sign-in for a refresh token, kept for revocation."""
    if not get_settings().apple_revoke_configured:
        return None
    try:
        res = httpx.post(
            f"{APPLE_ISSUER}/auth/token",
            data={"client_id": client_id, "client_secret": _apple_client_secret(client_id), "code": code, "grant_type": "authorization_code"},
            timeout=15,
        )
    except httpx.HTTPError:
        log.warning("Apple token exchange: network error")
        return None
    if res.status_code != 200:
        log.warning("Apple token exchange failed: %s %s", res.status_code, res.text[:300])
        return None
    return res.json().get("refresh_token")


def apple_revoke(refresh_token: str, client_id: str) -> bool:
    if not get_settings().apple_revoke_configured:
        return False
    try:
        res = httpx.post(
            f"{APPLE_ISSUER}/auth/revoke",
            data={
                "client_id": client_id,
                "client_secret": _apple_client_secret(client_id),
                "token": refresh_token,
                "token_type_hint": "refresh_token",
            },
            timeout=15,
        )
    except httpx.HTTPError:
        log.warning("Apple revoke: network error")
        return False
    if res.status_code != 200:
        log.warning("Apple revoke failed: %s %s", res.status_code, res.text[:300])
    return res.status_code == 200
