"""Passwords, tokens and encryption at rest."""

import base64
import hashlib
import secrets
import time
from datetime import timedelta
from typing import Any

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import InvalidHashError, VerificationError
from cryptography.fernet import Fernet, InvalidToken

from .config import get_settings

_hasher = PasswordHasher()
# Verified when the email is unknown, so a wrong email takes as long as a wrong password.
_DUMMY_HASH = _hasher.hash("vyntro-timing-equalizer")

MIN_PASSWORD = 8
MAX_PASSWORD = 256


def hash_password(password: str) -> str:
    return _hasher.hash(password)


def verify_password(password_hash: str | None, password: str) -> bool:
    try:
        return _hasher.verify(password_hash or _DUMMY_HASH, password) and password_hash is not None
    except (VerificationError, InvalidHashError):
        return False


def random_token(nbytes: int = 32) -> str:
    return secrets.token_urlsafe(nbytes)


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def pkce_challenge(verifier: str) -> str:
    digest = hashlib.sha256(verifier.encode()).digest()
    return base64.urlsafe_b64encode(digest).rstrip(b"=").decode()


def sha256_hex(value: str) -> str:
    return hashlib.sha256(value.encode()).hexdigest()


# ---------- JWTs signed by this server ----------

def _secret() -> str:
    return get_settings().jwt_secret


def create_access_token(user_id: str, provider: str) -> tuple[str, int]:
    ttl = timedelta(minutes=get_settings().access_token_ttl_minutes)
    now = int(time.time())
    exp = now + int(ttl.total_seconds())
    token = jwt.encode({"sub": user_id, "prv": provider, "typ": "access", "iat": now, "exp": exp}, _secret(), algorithm="HS256")
    return token, exp


def decode_access_token(token: str) -> dict[str, Any] | None:
    try:
        claims = jwt.decode(token, _secret(), algorithms=["HS256"], options={"require": ["exp", "sub"]})
    except jwt.PyJWTError:
        return None
    return claims if claims.get("typ") == "access" else None


def sign_state(data: dict[str, Any], ttl_seconds: int = 600) -> str:
    now = int(time.time())
    return jwt.encode({**data, "typ": "state", "iat": now, "exp": now + ttl_seconds}, _secret(), algorithm="HS256")


def verify_state(token: str) -> dict[str, Any] | None:
    try:
        claims = jwt.decode(token, _secret(), algorithms=["HS256"])
    except jwt.PyJWTError:
        return None
    return claims if claims.get("typ") == "state" else None


# ---------- Encryption at rest (Apple refresh tokens) ----------

def _fernet() -> Fernet:
    key = hashlib.sha256(("vyntro-at-rest:" + _secret()).encode()).digest()
    return Fernet(base64.urlsafe_b64encode(key))


def encrypt(value: str) -> str:
    return _fernet().encrypt(value.encode()).decode()


def decrypt(value: str) -> str | None:
    try:
        return _fernet().decrypt(value.encode()).decode()
    except InvalidToken:
        return None
