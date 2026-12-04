"""The signed-in user's own account."""

import logging
from typing import Any

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..accounts import AuthedUser, current_user, delete_user, user_json
from ..db import get_db
from ..entitlements import forget_tier
from ..models import Identity
from ..providers import apple_revoke
from ..security import decrypt

log = logging.getLogger("vyntro.account")

router = APIRouter(prefix="/v1/me", tags=["account"])


@router.get("")
def me(auth: AuthedUser = Depends(current_user)) -> dict[str, Any]:
    return user_json(auth.user, auth.provider)


class UpdateBody(BaseModel):
    name: str | None = Field(default=None, max_length=200)


@router.patch("")
def update_me(body: UpdateBody, auth: AuthedUser = Depends(current_user), db: Session = Depends(get_db)) -> dict[str, Any]:
    user = db.merge(auth.user)
    user.name = (body.name or "").strip()[:200] or None
    db.commit()
    return user_json(user, auth.provider)


@router.delete("")
def delete_me(auth: AuthedUser = Depends(current_user), db: Session = Depends(get_db)) -> dict[str, Any]:
    """Deletes the account and everything stored for it. Apple tokens are revoked first,
    as App Store guideline 5.1.1(v) requires for apps with Sign in with Apple."""
    for identity in db.scalars(select(Identity).where(Identity.user_id == auth.user.id, Identity.provider == "apple")):
        token = decrypt(identity.provider_token) if identity.provider_token else None
        if token and identity.provider_client_id and not apple_revoke(token, identity.provider_client_id):
            log.warning("Apple token for user %s could not be revoked", auth.user.id)
    delete_user(db, auth.user.id)
    forget_tier(auth.user.id)
    return {}
