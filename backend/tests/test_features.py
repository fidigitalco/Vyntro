import base64
import json
from typing import Any

import pytest
from fastapi.testclient import TestClient

from app.db import SessionLocal
from app.models import OfferCode
from app.providers import ProviderIdentity

JPEG = base64.b64encode(b"\xff\xd8\xff\xe0" + b"0" * 100).decode()

SUMMARY = {
    "goal": "muscle",
    "experience": "beginner",
    "daysPerWeek": 3,
    "workoutsLast4Weeks": 10,
    "weeklySetsByMuscle": {"chest": 9},
    "avgProteinG": 110,
    "proteinTargetG": 140,
    "weightChange30dKg": 0.5,
    "strengthTrends": [{"exercise": "Bench press", "pct": 4.2}],
    "insightKeys": ["proteinLow"],
    "somethingNew": "ignored",
}


@pytest.fixture
def auth(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> dict[str, str]:
    monkeypatch.setattr(
        "app.routers.auth.verify_apple_token", lambda t, n: ProviderIdentity("apple", "s1", "a@b.co", True, None, "com.fidigital.vyntro")
    )
    s = client.post("/v1/auth/apple", json={"identity_token": "t", "nonce": "n" * 20}).json()
    return {"Authorization": f"Bearer {s['access_token']}"}


def test_ai_needs_sign_in(client: TestClient) -> None:
    assert client.post("/v1/ai/coach", json={"summary": SUMMARY, "question": "hi"}).status_code == 401


def test_coach_quota_and_refund(client: TestClient, auth: dict[str, str], monkeypatch: pytest.MonkeyPatch) -> None:
    got: list[Any] = []

    def fake_coach(summary: dict[str, Any], question: str, lang: str) -> dict[str, Any]:
        got.append((summary, question, lang))
        return {"answer": "Eat more protein.", "suggestions": ["Add a shake"]}

    monkeypatch.setattr("app.ai.coach", fake_coach)
    r = client.post("/v1/ai/coach", json={"summary": SUMMARY, "question": " more protein? ", "lang": "az"}, headers=auth)
    assert r.status_code == 200, r.text
    assert r.json() == {"answer": "Eat more protein.", "suggestions": ["Add a shake"], "remaining": 4}
    summary, question, lang = got[0]
    assert "somethingNew" not in summary and question == "more protein?" and lang == "az"

    def failing(*_: Any) -> dict[str, Any]:
        from app.errors import ApiProblem

        raise ApiProblem(502, "ai_failed")

    monkeypatch.setattr("app.ai.coach", failing)
    assert client.post("/v1/ai/coach", json={"summary": SUMMARY, "question": "x"}, headers=auth).status_code == 502
    # A failed call doesn't count.
    assert client.get("/v1/ai/usage", headers=auth).json()["coach"] == {"used": 1, "limit": 5}

    monkeypatch.setattr("app.ai.coach", fake_coach)
    for _ in range(4):
        assert client.post("/v1/ai/coach", json={"summary": SUMMARY, "question": "x"}, headers=auth).status_code == 200
    r = client.post("/v1/ai/coach", json={"summary": SUMMARY, "question": "x"}, headers=auth)
    assert r.status_code == 429 and r.json()["code"] == "quota_exceeded" and r.json()["limit"] == 5


def test_pro_tier_from_revenuecat(client: TestClient, auth: dict[str, str], monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr("app.routers.ai.get_tier", lambda uid: "pro")
    assert client.get("/v1/ai/usage", headers=auth).json()["foodScan"]["limit"] == 100


def test_food_scan(client: TestClient, auth: dict[str, str], monkeypatch: pytest.MonkeyPatch) -> None:
    item = {"name": "Rice", "grams": 150, "calories": 195, "proteinG": 4, "carbsG": 42, "fatG": 0.4, "confidence": 0.8}
    monkeypatch.setattr("app.ai.food_scan", lambda b64, media, lang: [item] if media == "image/jpeg" else [])
    r = client.post("/v1/ai/food-scan", json={"imageBase64": JPEG, "lang": "en"}, headers=auth)
    assert r.status_code == 200 and r.json()["items"] == [item]
    bad = base64.b64encode(b"GIF89a....").decode()
    assert client.post("/v1/ai/food-scan", json={"imageBase64": bad}, headers=auth).json()["code"] == "invalid_image"
    assert client.post("/v1/ai/food-scan", json={"imageBase64": "%%%"}, headers=auth).json()["code"] == "invalid_image"


def test_food_estimate_shares_food_scan_quota(client: TestClient, auth: dict[str, str], monkeypatch: pytest.MonkeyPatch) -> None:
    item = {"name": "Şor", "grams": 150, "calories": 240, "proteinG": 25, "carbsG": 5, "fatG": 13, "confidence": 0.6}
    seen: list[str] = []
    monkeypatch.setattr("app.ai.food_text", lambda text, lang: seen.append(text) or [item])
    r = client.post("/v1/ai/food-estimate", json={"text": "  şor   1 kasa ", "lang": "az"}, headers=auth)
    assert r.status_code == 200 and r.json() == {"items": [item], "remaining": 4}
    assert seen == ["şor 1 kasa"]
    assert client.get("/v1/ai/usage", headers=auth).json()["foodScan"]["used"] == 1
    assert client.post("/v1/ai/food-estimate", json={"text": "   "}, headers=auth).status_code == 422
    assert client.post("/v1/ai/food-estimate", json={"text": "x"}).status_code == 401


def test_food_text_parses_model_output(monkeypatch: pytest.MonkeyPatch) -> None:
    from app import ai

    monkeypatch.setattr(ai, "_ask_json", lambda *a: {"items": [{"name": "Şor", "grams": 150, "calories": 240.4, "proteinG": 25, "carbsG": 5, "fatG": 13, "confidence": 0.6}]})
    assert ai.food_text("şor", "az")[0]["calories"] == 240


def test_food_scan_parses_and_clamps_model_output(monkeypatch: pytest.MonkeyPatch) -> None:
    from app import ai

    monkeypatch.setattr(
        ai,
        "_ask_json",
        lambda *a: {
            "items": [
                {"name": " Egg ", "grams": 50.4, "calories": 72.2, "proteinG": 6.33, "carbsG": 0.36, "fatG": 4.75, "confidence": 0.912},
                {"name": "Bad", "grams": -5, "calories": 1, "proteinG": 0, "carbsG": 0, "fatG": 0, "confidence": 2},
            ]
        },
    )
    assert ai.food_scan("x", "image/jpeg", "en") == [
        {"name": "Egg", "grams": 50, "calories": 72, "proteinG": 6.3, "carbsG": 0.4, "fatG": 4.8, "confidence": 0.91}
    ]


def test_referrals(client: TestClient) -> None:
    with SessionLocal() as db:
        db.add_all(
            [
                OfferCode(code="INV-IOS-1", kind="invitee", platform="ios"),
                OfferCode(code="REW-IOS-1", kind="inviter", platform="ios"),
            ]
        )
        db.commit()
    inviter, invitee, third = "11111111-aaaa", "22222222-bbbb", "33333333-cccc"
    a = client.post("/v1/referrals/code", json={"installId": inviter}).json()
    assert len(a["code"]) == 6 and a["url"].endswith(a["code"])
    assert client.post("/v1/referrals/code", json={"installId": inviter}).json() == a

    assert client.post("/v1/referrals/redeem", json={"installId": inviter, "code": a["code"]}).json() == {"ok": False, "messageKey": "ownCode"}
    assert client.post("/v1/referrals/redeem", json={"installId": invitee, "code": "ZZZZZZ"}).json() == {"ok": False, "messageKey": "invalid"}
    ok = client.post("/v1/referrals/redeem", json={"installId": invitee, "code": a["code"].lower()}).json()
    assert ok == {"ok": True, "offerCode": "INV-IOS-1"}
    again = client.post("/v1/referrals/redeem", json={"installId": invitee, "code": a["code"]}).json()
    assert again == {"ok": False, "messageKey": "alreadyUsed"}

    rewards = client.get("/v1/referrals/rewards", params={"installId": inviter}).json()["rewards"]
    assert [r["offerCode"] for r in rewards] == ["REW-IOS-1"]

    # Pool empty: a clear error, nothing recorded.
    r = client.post("/v1/referrals/redeem", json={"installId": third, "code": a["code"]})
    assert r.status_code == 503 and r.json()["code"] == "no_offer_codes"


def test_shop_catalog(client: TestClient, tmp_path: Any) -> None:
    from app.cli import import_shop

    path = tmp_path / "shop.json"
    path.write_text(
        json.dumps(
            [
                {
                    "id": "db-1",
                    "category": "home_equipment",
                    "partner": "Shop",
                    "url": "https://shop.example/a?aff=1",
                    "price": "99 ₼",
                    "translations": {"en": {"title": "Dumbbells", "description": "Adjustable"}, "az": {"title": "Hantellər", "description": "Tənzimlənən"}},
                    "regions": ["az"],
                    "equipment": ["home"],
                },
                {"id": "wp-1", "category": "supplements", "partner": "P", "url": "https://p.example", "translations": {"en": {"title": "Whey"}}},
            ]
        ),
        encoding="utf-8",
    )
    import_shop(str(path))
    az = client.get("/v1/shop/catalog", params={"lang": "az", "region": "AZ"}).json()
    assert [p["title"] for p in az["products"]] == ["Hantellər", "Whey"]
    assert az["products"][0]["equipment"] == ["home"] and az["updatedAt"].endswith("Z")
    tr = client.get("/v1/shop/catalog", params={"lang": "tr", "region": "TR"}).json()
    assert [p["title"] for p in tr["products"]] == ["Whey"]
