"""The user's tier, from RevenueCat. The app logs in to RevenueCat with the account id."""

import logging
from datetime import UTC, datetime
from typing import Literal
from urllib.parse import quote

import httpx

from .config import get_settings
from .store import cache_delete, cache_get, cache_set

log = logging.getLogger("vyntro.entitlements")

Tier = Literal["free", "pro", "lifetime"]

# Same numbers as TIER_LIMITS in the app (src/domain/pro.ts).
AI_LIMITS: dict[Tier, dict[str, int]] = {
    "free": {"coach": 5, "food_scan": 5},
    "pro": {"coach": 100, "food_scan": 100},
    "lifetime": {"coach": 20, "food_scan": 20},
}

_CACHE_SECONDS = 300


def _parse_date(value: str) -> datetime | None:
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None


def get_tier(user_id: str) -> Tier:
    s = get_settings()
    if not s.revenuecat_secret_key:
        return "free"
    cached = cache_get(f"tier:{user_id}")
    if cached in AI_LIMITS:
        return cached  # type: ignore[no-any-return]
    try:
        res = httpx.get(
            f"https://api.revenuecat.com/v1/subscribers/{quote(user_id, safe='')}",
            headers={"Authorization": f"Bearer {s.revenuecat_secret_key}"},
            timeout=10,
        )
        res.raise_for_status()
        ent = res.json().get("subscriber", {}).get("entitlements", {}).get(s.revenuecat_entitlement)
    except (httpx.HTTPError, ValueError) as e:
        # Don't cache a failure: a paying user would be stuck on free limits.
        log.warning("RevenueCat lookup failed: %s", e)
        return "free"
    tier: Tier = "free"
    if ent:
        expires = ent.get("expires_date")
        if expires is None:
            tier = "lifetime"
        else:
            end = _parse_date(expires)
            grace = ent.get("grace_period_expires_date")
            grace_end = _parse_date(grace) if grace else None
            now = datetime.now(UTC)
            if (end and end > now) or (grace_end and grace_end > now):
                tier = "pro"
    cache_set(f"tier:{user_id}", tier, _CACHE_SECONDS)
    return tier


def forget_tier(user_id: str) -> None:
    cache_delete(f"tier:{user_id}")
