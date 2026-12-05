"""Affiliate shop catalog, managed in the database (see app/cli.py import-shop)."""

from datetime import UTC
from typing import Any, Literal

from fastapi import APIRouter, Depends, Query, Response
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db, utcnow
from ..models import ShopProduct

router = APIRouter(prefix="/v1/shop", tags=["shop"])


@router.get("/catalog")
def catalog(
    response: Response,
    lang: Literal["en", "ru", "az", "tr", "es", "pt", "fr", "de", "it", "pl", "uk", "id", "zh", "ja", "ko", "hi"] = "en",
    region: str | None = Query(default=None, max_length=8),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    region = region.upper() if region else None
    rows = db.scalars(select(ShopProduct).where(ShopProduct.active.is_(True)).order_by(ShopProduct.sort, ShopProduct.id)).all()
    products = []
    for p in rows:
        if p.regions and (region is None or region not in p.regions):
            continue
        tr = p.translations.get(lang) or p.translations.get("en") or {}
        if not tr.get("title"):
            continue
        item: dict[str, Any] = {
            "id": p.id,
            "category": p.category,
            "title": tr["title"],
            "description": tr.get("description", ""),
            "imageUrl": p.image_url,
            "price": p.price,
            "partner": p.partner,
            "url": p.url,
        }
        if p.equipment:
            item["equipment"] = p.equipment
        if p.goals:
            item["goals"] = p.goals
        products.append(item)
    updated = max((p.updated_at for p in rows), default=utcnow())
    response.headers["Cache-Control"] = "public, max-age=300"
    return {"products": products, "updatedAt": updated.replace(tzinfo=UTC).isoformat().replace("+00:00", "Z")}
