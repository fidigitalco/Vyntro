"""Invite codes. Both friends get a store offer code from a pool imported with the CLI."""

import re
import secrets
from typing import Any

from fastapi import APIRouter, Depends, Header, Query, Request
from pydantic import BaseModel, Field
from sqlalchemy import select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_db, utcnow
from ..errors import ApiProblem
from ..models import OfferCode, ReferralCode, ReferralRedemption
from ..store import client_ip, limit

router = APIRouter(prefix="/v1/referrals", tags=["referrals"])

# No 0/O, 1/I/L: codes are read aloud and typed by hand.
_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
_INSTALL_RE = re.compile(r"^[A-Za-z0-9-]{8,64}$")


def _install(install_id: str) -> str:
    if not _INSTALL_RE.match(install_id):
        raise ApiProblem(400, "invalid_install_id", "Invalid install id.")
    return install_id


def _platform(header: str | None) -> str:
    return "android" if (header or "").lower() == "android" else "ios"


def _take_offer_code(db: Session, kind: str, platform: str, install_id: str) -> str | None:
    """Assigns one unused code atomically (retries if another request took it first)."""
    for _ in range(5):
        code = db.scalar(
            select(OfferCode).where(OfferCode.kind == kind, OfferCode.platform == platform, OfferCode.assigned_install_id.is_(None)).limit(1)
        )
        if code is None:
            return None
        won = db.execute(
            update(OfferCode)
            .where(OfferCode.id == code.id, OfferCode.assigned_install_id.is_(None))
            .values(assigned_install_id=install_id, assigned_at=utcnow())
        ).rowcount
        if won:
            return code.code
    return None


class CodeBody(BaseModel):
    installId: str = Field(max_length=64)


@router.post("/code")
def my_code(body: CodeBody, request: Request, x_platform: str | None = Header(default=None), db: Session = Depends(get_db)) -> dict[str, Any]:
    limit("ref-ip", client_ip(request), 30, 60)
    install_id = _install(body.installId)
    row = db.get(ReferralCode, install_id)
    for _ in range(5):
        if row is not None:
            break
        try:
            row = ReferralCode(install_id=install_id, code="".join(secrets.choice(_ALPHABET) for _ in range(6)), platform=_platform(x_platform))
            db.add(row)
            db.commit()
        except IntegrityError:  # code collision, or a parallel request created it
            db.rollback()
            row = db.get(ReferralCode, install_id)
    if row is None:
        raise ApiProblem(503, "try_again", "Try again.")
    return {"code": row.code, "url": get_settings().referral_link_base + row.code}


class RedeemBody(BaseModel):
    installId: str = Field(max_length=64)
    code: str = Field(max_length=32)


@router.post("/redeem")
def redeem(body: RedeemBody, request: Request, x_platform: str | None = Header(default=None), db: Session = Depends(get_db)) -> dict[str, Any]:
    limit("ref-redeem-ip", client_ip(request), 10, 300)
    install_id = _install(body.installId)
    code = re.sub(r"[^A-Z0-9]", "", body.code.upper())
    owner = db.scalar(select(ReferralCode).where(ReferralCode.code == code)) if code else None
    if owner is None:
        return {"ok": False, "messageKey": "invalid"}
    if owner.install_id == install_id:
        return {"ok": False, "messageKey": "ownCode"}
    if db.get(ReferralRedemption, install_id) is not None:
        return {"ok": False, "messageKey": "alreadyUsed"}
    offer = _take_offer_code(db, "invitee", _platform(x_platform), install_id)
    if offer is None:
        db.rollback()
        raise ApiProblem(503, "no_offer_codes", "No offer codes left.")
    try:
        db.add(ReferralRedemption(invitee_install_id=install_id, code=code, inviter_install_id=owner.install_id))
        db.flush()
    except IntegrityError:
        db.rollback()
        return {"ok": False, "messageKey": "alreadyUsed"}
    # The inviter's reward; shown in their app via /rewards. If the pool is empty it is skipped.
    _take_offer_code(db, "inviter", owner.platform, owner.install_id)
    db.commit()
    return {"ok": True, "offerCode": offer}


@router.get("/rewards")
def rewards(request: Request, installId: str = Query(max_length=64), db: Session = Depends(get_db)) -> dict[str, Any]:
    limit("ref-ip", client_ip(request), 30, 60)
    install_id = _install(installId)
    rows = db.scalars(
        select(OfferCode).where(OfferCode.kind == "inviter", OfferCode.assigned_install_id == install_id).order_by(OfferCode.assigned_at)
    ).all()
    return {"rewards": [{"offerCode": r.code, "createdAt": r.assigned_at.isoformat() + "Z" if r.assigned_at else None} for r in rows]}
