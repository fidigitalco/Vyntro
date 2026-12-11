"""Read-mostly admin API for the fidigital admin panel (server to server).

Every request carries X-Admin-Key = ADMIN_API_KEY. Without that setting the
whole router answers 404, so it does not exist on servers that never set it.
Nothing here returns secrets: no password hashes, tokens or Apple refresh tokens.
"""

import hmac
from datetime import datetime, timedelta
from typing import Any

from fastapi import APIRouter, Depends, Header, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_db, utcnow
from ..models import AiUsage, Identity, OfferCode, ReferralCode, ReferralRedemption, RefreshToken, ShopProduct, User


def require_key(x_admin_key: str = Header(default="")) -> None:
    key = get_settings().admin_api_key
    if not key:
        raise HTTPException(404)
    if not hmac.compare_digest(x_admin_key.encode(), key.encode()):
        raise HTTPException(401, "bad admin key")


router = APIRouter(prefix="/v1/admin", tags=["admin"], dependencies=[Depends(require_key)])


def _iso(d: datetime | None) -> str | None:
    return d.isoformat(timespec="seconds") + "Z" if d else None


def _month() -> str:
    return utcnow().strftime("%Y-%m")


@router.get("/overview")
def overview(days: int = Query(30, ge=7, le=365), db: Session = Depends(get_db)) -> dict[str, Any]:
    now = utcnow()
    today = now.replace(hour=0, minute=0, second=0, microsecond=0)
    since = today - timedelta(days=days - 1)

    def users_since(t: datetime) -> int:
        return db.scalar(select(func.count()).select_from(User).where(User.created_at >= t)) or 0

    total = db.scalar(select(func.count()).select_from(User)) or 0
    verified = db.scalar(select(func.count()).select_from(User).where(User.email_verified.is_(True))) or 0
    # A session row is written at every sign-in and every token refresh (hourly
    # while the app is used), so its newest created_at is the user's last visit.
    def active_since(t: datetime) -> int:
        return db.scalar(select(func.count(func.distinct(RefreshToken.user_id))).where(RefreshToken.created_at >= t)) or 0

    signups: dict[str, int] = {(since + timedelta(days=i)).date().isoformat(): 0 for i in range(days)}
    for (created,) in db.execute(select(User.created_at).where(User.created_at >= since)):
        key = created.date().isoformat()
        if key in signups:
            signups[key] += 1

    providers = {"email": db.scalar(select(func.count()).select_from(User).where(User.password_hash.is_not(None))) or 0}
    for provider, n in db.execute(select(Identity.provider, func.count(func.distinct(Identity.user_id))).group_by(Identity.provider)):
        providers[provider] = n

    month = _month()
    ai = {f: n for f, n in db.execute(select(AiUsage.feature, func.sum(AiUsage.count)).where(AiUsage.month == month).group_by(AiUsage.feature))}
    ai_users = db.scalar(select(func.count(func.distinct(AiUsage.user_id))).where(AiUsage.month == month)) or 0
    ai_months = [
        {"month": m, "feature": f, "count": int(n)}
        for m, f, n in db.execute(select(AiUsage.month, AiUsage.feature, func.sum(AiUsage.count)).group_by(AiUsage.month, AiUsage.feature).order_by(AiUsage.month))
    ][-24:]

    pool = [
        {"kind": k, "platform": p, "total": t, "assigned": int(a or 0)}
        for k, p, t, a in db.execute(
            select(OfferCode.kind, OfferCode.platform, func.count(), func.count(OfferCode.assigned_install_id)).group_by(OfferCode.kind, OfferCode.platform)
        )
    ]

    return {
        "users": {
            "total": total,
            "verified": verified,
            "newToday": users_since(today),
            "new7": users_since(today - timedelta(days=6)),
            "new30": users_since(today - timedelta(days=29)),
            "active1": active_since(now - timedelta(days=1)),
            "active7": active_since(now - timedelta(days=7)),
            "active30": active_since(now - timedelta(days=30)),
        },
        "signups": [{"day": d, "count": n} for d, n in signups.items()],
        "providers": providers,
        "ai": {"month": month, "byFeature": {k: int(v or 0) for k, v in ai.items()}, "users": ai_users, "history": ai_months},
        "referrals": {
            "codes": db.scalar(select(func.count()).select_from(ReferralCode)) or 0,
            "redemptions": db.scalar(select(func.count()).select_from(ReferralRedemption)) or 0,
            "offerCodes": pool,
        },
        "shop": {
            "total": db.scalar(select(func.count()).select_from(ShopProduct)) or 0,
            "active": db.scalar(select(func.count()).select_from(ShopProduct).where(ShopProduct.active.is_(True))) or 0,
        },
    }


@router.get("/users")
def users(
    q: str = Query("", max_length=200),
    page: int = Query(1, ge=1, le=10_000),
    per: int = Query(25, ge=5, le=100),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    where = []
    if q.strip():
        like = f"%{q.strip().lower()}%"
        where.append(or_(func.lower(User.email).like(like), func.lower(User.name).like(like), User.id == q.strip()))
    total = db.scalar(select(func.count()).select_from(User).where(*where)) or 0
    rows = db.scalars(select(User).where(*where).order_by(User.created_at.desc()).offset((page - 1) * per).limit(per)).all()
    ids = [u.id for u in rows]

    providers: dict[str, list[str]] = {i: [] for i in ids}
    for uid, provider in db.execute(select(Identity.user_id, Identity.provider).where(Identity.user_id.in_(ids))):
        providers[uid].append(provider)
    last_seen = dict(db.execute(select(RefreshToken.user_id, func.max(RefreshToken.created_at)).where(RefreshToken.user_id.in_(ids)).group_by(RefreshToken.user_id)).all())
    month = _month()
    ai = dict(db.execute(select(AiUsage.user_id, func.sum(AiUsage.count)).where(AiUsage.user_id.in_(ids), AiUsage.month == month).group_by(AiUsage.user_id)).all())

    items = []
    for u in rows:
        items.append({
            "id": u.id,
            "email": u.email,
            "name": u.name,
            "verified": u.email_verified,
            "createdAt": _iso(u.created_at),
            "lastSeen": _iso(last_seen.get(u.id)),
            "providers": (["email"] if u.password_hash else []) + sorted(providers[u.id]),
            "aiThisMonth": int(ai.get(u.id) or 0),
        })
    return {"items": items, "total": total, "page": page, "pages": max(1, -(-total // per))}


@router.get("/users/{user_id}")
def user(user_id: str, db: Session = Depends(get_db)) -> dict[str, Any]:
    u = db.get(User, user_id)
    if not u:
        raise HTTPException(404)
    now = utcnow()
    identities = db.scalars(select(Identity).where(Identity.user_id == u.id)).all()
    sessions = db.scalars(select(RefreshToken).where(RefreshToken.user_id == u.id).order_by(RefreshToken.created_at.desc()).limit(200)).all()
    usage = db.scalars(select(AiUsage).where(AiUsage.user_id == u.id).order_by(AiUsage.month.desc())).all()
    return {
        "id": u.id,
        "email": u.email,
        "name": u.name,
        "verified": u.email_verified,
        "hasPassword": u.password_hash is not None,
        "createdAt": _iso(u.created_at),
        "identities": [{"provider": i.provider, "email": i.email, "createdAt": _iso(i.created_at)} for i in identities],
        "lastSeen": _iso(sessions[0].created_at) if sessions else None,
        "activeSessions": sum(1 for s in sessions if s.revoked_at is None and s.expires_at > now),
        "signIns": [{"provider": s.provider, "at": _iso(s.created_at)} for s in sessions[:20]],
        "ai": [{"month": a.month, "feature": a.feature, "count": a.count} for a in usage],
    }


@router.get("/shop")
def shop(db: Session = Depends(get_db)) -> dict[str, Any]:
    rows = db.scalars(select(ShopProduct).order_by(ShopProduct.sort, ShopProduct.id)).all()
    return {
        "items": [
            {
                "id": p.id,
                "category": p.category,
                "partner": p.partner,
                "title": (p.translations.get("az") or p.translations.get("en") or {}).get("title", p.id),
                "price": p.price,
                "imageUrl": p.image_url,
                "url": p.url,
                "regions": p.regions,
                "active": p.active,
                "updatedAt": _iso(p.updated_at),
            }
            for p in rows
        ]
    }


class ShopPatch(BaseModel):
    active: bool


@router.patch("/shop/{product_id}")
def shop_patch(product_id: str, body: ShopPatch, db: Session = Depends(get_db)) -> dict[str, Any]:
    p = db.get(ShopProduct, product_id)
    if not p:
        raise HTTPException(404)
    p.active = body.active
    db.commit()
    return {"id": p.id, "active": p.active}
