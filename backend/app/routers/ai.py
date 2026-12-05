"""AI food scan and coach. Signed-in users only, with monthly quotas by tier."""

import base64
import binascii
from typing import Any, Literal

from fastapi import APIRouter, Depends, Request
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import insert, select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .. import ai
from ..accounts import AuthedUser, current_user
from ..config import get_settings
from ..db import get_db, utcnow
from ..entitlements import AI_LIMITS, get_tier
from ..errors import ApiProblem
from ..models import AiUsage
from ..store import client_ip, limit

router = APIRouter(prefix="/v1/ai", tags=["ai"])

Lang = Literal["en", "ru", "az", "tr", "es", "pt", "fr", "de", "it", "pl", "uk", "id", "zh", "ja", "ko", "hi"]


def _reserve(db: Session, user_id: str, feature: str) -> tuple[str, int]:
    """Takes one use from this month's quota (UTC) atomically, or raises 429."""
    tier = get_tier(user_id)
    cap = AI_LIMITS[tier][feature]
    month = utcnow().strftime("%Y-%m")
    key = (AiUsage.user_id == user_id, AiUsage.feature == feature, AiUsage.month == month)
    if db.scalar(select(AiUsage.count).where(*key)) is None:
        try:
            db.execute(insert(AiUsage).values(user_id=user_id, feature=feature, month=month, count=0))
            db.commit()
        except IntegrityError:
            db.rollback()
    won = db.execute(update(AiUsage).where(*key, AiUsage.count < cap).values(count=AiUsage.count + 1)).rowcount
    db.commit()
    if not won:
        raise ApiProblem(429, "quota_exceeded", "This month's AI limit is used up.", tier=tier, limit=cap)
    return month, cap


def _refund(db: Session, user_id: str, feature: str, month: str) -> None:
    db.execute(
        update(AiUsage)
        .where(AiUsage.user_id == user_id, AiUsage.feature == feature, AiUsage.month == month, AiUsage.count > 0)
        .values(count=AiUsage.count - 1)
    )
    db.commit()


def _used(db: Session, user_id: str, feature: str, month: str) -> int:
    return int(db.scalar(select(AiUsage.count).where(AiUsage.user_id == user_id, AiUsage.feature == feature, AiUsage.month == month)) or 0)


# ---------- Food scan ----------

class FoodScanRequest(BaseModel):
    imageBase64: str = Field(max_length=6_000_000)
    lang: Lang = "en"


def _image(b64: str) -> tuple[str, str]:
    if b64.startswith("data:"):
        b64 = b64.split(",", 1)[-1]
    try:
        raw = base64.b64decode(b64, validate=True)
    except (binascii.Error, ValueError) as e:
        raise ApiProblem(400, "invalid_image", "The image could not be read.") from e
    if len(raw) > get_settings().max_image_bytes:
        raise ApiProblem(413, "image_too_large", "The image is too large.")
    if raw.startswith(b"\xff\xd8\xff"):
        media = "image/jpeg"
    elif raw.startswith(b"\x89PNG\r\n\x1a\n"):
        media = "image/png"
    elif raw[:4] == b"RIFF" and raw[8:12] == b"WEBP":
        media = "image/webp"
    else:
        raise ApiProblem(400, "invalid_image", "Send a JPEG, PNG or WebP image.")
    return b64, media


@router.post("/food-scan")
def food_scan(body: FoodScanRequest, request: Request, auth: AuthedUser = Depends(current_user), db: Session = Depends(get_db)) -> dict[str, Any]:
    limit("ai-ip", client_ip(request), 30, 60)
    limit("ai-user", auth.user.id, 10, 60)
    b64, media = _image(body.imageBase64)
    month, cap = _reserve(db, auth.user.id, "food_scan")
    try:
        items = ai.food_scan(b64, media, body.lang)
    except Exception:
        _refund(db, auth.user.id, "food_scan", month)
        raise
    return {"items": items, "remaining": max(0, cap - _used(db, auth.user.id, "food_scan", month))}


class FoodTextRequest(BaseModel):
    text: str = Field(min_length=1, max_length=200)
    lang: Lang = "en"


@router.post("/food-estimate")
def food_estimate(body: FoodTextRequest, request: Request, auth: AuthedUser = Depends(current_user), db: Session = Depends(get_db)) -> dict[str, Any]:
    """Nutrition for a typed food ("şor", "2 eggs"). Uses the food-scan quota."""
    limit("ai-ip", client_ip(request), 30, 60)
    limit("ai-user", auth.user.id, 10, 60)
    text = " ".join(body.text.split())
    if not text:
        raise ApiProblem(422, "validation_error", "Type a food.")
    month, cap = _reserve(db, auth.user.id, "food_scan")
    try:
        items = ai.food_text(text, body.lang)
    except Exception:
        _refund(db, auth.user.id, "food_scan", month)
        raise
    return {"items": items, "remaining": max(0, cap - _used(db, auth.user.id, "food_scan", month))}


# ---------- Coach ----------

class _Lenient(BaseModel):
    model_config = ConfigDict(extra="ignore")


class StrengthTrend(_Lenient):
    exercise: str = Field(max_length=100)
    pct: float


class Targets(_Lenient):
    calories: float | None = None
    proteinG: float | None = None
    carbsG: float | None = None
    fatG: float | None = None


class Today(_Lenient):
    calories: float
    proteinG: float
    carbsG: float
    fatG: float
    waterMl: float
    targets: Targets


class Body(_Lenient):
    age: float | None = None
    sex: Literal["male", "female"] | None = None
    heightCm: float | None = None
    weightKg: float | None = None
    targetWeightKg: float | None = None


class CoachSummary(_Lenient):
    goal: str = Field(max_length=50)
    experience: str = Field(max_length=50)
    daysPerWeek: int = Field(ge=0, le=7)
    workoutsLast4Weeks: int = Field(ge=0, le=200)
    weeklySetsByMuscle: dict[str, float] = Field(max_length=40)
    avgProteinG: float | None = None
    proteinTargetG: float | None = None
    weightChange30dKg: float | None = None
    strengthTrends: list[StrengthTrend] = Field(max_length=10)
    insightKeys: list[str] = Field(max_length=30)
    today: Today | None = None
    body: Body | None = None


class CoachRequest(BaseModel):
    summary: CoachSummary
    question: str = Field(min_length=1, max_length=500)
    lang: Lang = "en"


@router.post("/coach")
def coach(body: CoachRequest, request: Request, auth: AuthedUser = Depends(current_user), db: Session = Depends(get_db)) -> dict[str, Any]:
    limit("ai-ip", client_ip(request), 30, 60)
    limit("ai-user", auth.user.id, 10, 60)
    month, cap = _reserve(db, auth.user.id, "coach")
    try:
        # Re-serialized from the validated model, so only the known fields reach the AI.
        res = ai.coach(body.summary.model_dump(exclude_none=True), body.question.strip(), body.lang)
    except Exception:
        _refund(db, auth.user.id, "coach", month)
        raise
    return {**res, "remaining": max(0, cap - _used(db, auth.user.id, "coach", month))}


@router.get("/usage")
def usage(auth: AuthedUser = Depends(current_user), db: Session = Depends(get_db)) -> dict[str, Any]:
    tier = get_tier(auth.user.id)
    month = utcnow().strftime("%Y-%m")
    return {
        "tier": tier,
        "month": month,
        "coach": {"used": _used(db, auth.user.id, "coach", month), "limit": AI_LIMITS[tier]["coach"]},
        "foodScan": {"used": _used(db, auth.user.id, "food_scan", month), "limit": AI_LIMITS[tier]["food_scan"]},
    }
