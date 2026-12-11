from typing import Any

import pytest
from fastapi.testclient import TestClient

from app.config import get_settings
from app.db import SessionLocal, utcnow
from app.models import AiUsage, ShopProduct, User
from tests.test_auth import _signup_and_verify

KEY = "admin-key-" + "k" * 40


@pytest.fixture
def admin_key(monkeypatch: pytest.MonkeyPatch) -> dict[str, str]:
    monkeypatch.setattr(get_settings(), "admin_api_key", KEY)
    return {"X-Admin-Key": KEY}


def test_admin_api_is_off_without_a_key(client: TestClient) -> None:
    assert client.get("/v1/admin/overview", headers={"X-Admin-Key": ""}).status_code == 404


def test_admin_api_rejects_a_wrong_key(client: TestClient, admin_key: dict[str, str]) -> None:
    assert client.get("/v1/admin/overview").status_code == 401
    assert client.get("/v1/admin/users", headers={"X-Admin-Key": "nope"}).status_code == 401


def test_overview_users_and_detail(client: TestClient, mails: list[dict[str, Any]], admin_key: dict[str, str]) -> None:
    _signup_and_verify(client, mails)
    client.post("/v1/auth/login", json={"email": "a@b.co", "password": "password1"})
    with SessionLocal() as db:
        uid = db.query(User).one().id
        db.add(AiUsage(user_id=uid, feature="coach", month=utcnow().strftime("%Y-%m"), count=3))
        db.commit()

    o = client.get("/v1/admin/overview", headers=admin_key).json()
    assert o["users"]["total"] == 1 and o["users"]["newToday"] == 1 and o["users"]["active1"] == 1
    assert o["providers"]["email"] == 1
    assert o["ai"]["byFeature"] == {"coach": 3} and o["ai"]["users"] == 1
    assert sum(d["count"] for d in o["signups"]) == 1 and len(o["signups"]) == 30

    u = client.get("/v1/admin/users", params={"q": "A@B"}, headers=admin_key).json()
    assert u["total"] == 1 and u["items"][0]["aiThisMonth"] == 3 and u["items"][0]["providers"] == ["email"]
    assert "password_hash" not in str(u)
    assert client.get("/v1/admin/users", params={"q": "zzz"}, headers=admin_key).json()["total"] == 0

    d = client.get(f"/v1/admin/users/{uid}", headers=admin_key).json()
    assert d["email"] == "a@b.co" and d["activeSessions"] >= 1 and d["ai"][0]["count"] == 3
    assert client.get("/v1/admin/users/missing", headers=admin_key).status_code == 404


def test_shop_toggle(client: TestClient, admin_key: dict[str, str]) -> None:
    with SessionLocal() as db:
        db.add(ShopProduct(id="bands", category="gear", partner="P", url="https://x.test", translations={"en": {"title": "Bands"}}))
        db.commit()
    assert client.get("/v1/admin/shop", headers=admin_key).json()["items"][0]["title"] == "Bands"
    assert client.patch("/v1/admin/shop/bands", json={"active": False}, headers=admin_key).json()["active"] is False
    assert client.get("/v1/admin/overview", headers=admin_key).json()["shop"] == {"total": 1, "active": 0}
