from typing import Any
from urllib.parse import parse_qs, urlsplit

import pytest
from fastapi.testclient import TestClient

from app.providers import ProviderIdentity
from app.security import pkce_challenge, sha256_hex, verify_state


def _token_from(link: str) -> str:
    return parse_qs(urlsplit(link).query)["token"][0]


def _signup_and_verify(client: TestClient, mails: list[dict[str, Any]], email: str = "a@b.co", pw: str = "password1") -> None:
    r = client.post("/v1/auth/signup", json={"email": email, "password": pw, "name": "Aysel", "lang": "az"})
    assert r.status_code == 200, r.text
    assert r.json() == {"status": "confirmEmail"}
    r = client.get("/v1/auth/verify-email", params={"token": _token_from(mails[-1]["link"])})
    assert r.status_code == 200


def test_email_signup_verify_login(client: TestClient, mails: list[dict[str, Any]]) -> None:
    r = client.post("/v1/auth/signup", json={"email": " A@B.co ", "password": "password1", "name": "Aysel", "lang": "az"})
    assert r.json() == {"status": "confirmEmail"}
    assert mails[0]["to"] == "a@b.co" and mails[0]["kind"] == "verify" and mails[0]["lang"] == "az"

    r = client.post("/v1/auth/login", json={"email": "a@b.co", "password": "password1"})
    assert r.status_code == 403 and r.json()["code"] == "email_not_confirmed"

    assert client.get("/v1/auth/verify-email", params={"token": _token_from(mails[0]["link"])}).status_code == 200
    # A link works once.
    assert client.get("/v1/auth/verify-email", params={"token": _token_from(mails[0]["link"])}).status_code == 400

    r = client.post("/v1/auth/login", json={"email": "A@b.co", "password": "password1"})
    assert r.status_code == 200
    s = r.json()
    assert s["user"] == {"id": s["user"]["id"], "email": "a@b.co", "provider": "email", "name": "Aysel"}

    me = client.get("/v1/me", headers={"Authorization": f"Bearer {s['access_token']}"})
    assert me.json()["email"] == "a@b.co"

    assert client.post("/v1/auth/signup", json={"email": "a@b.co", "password": "password2"}).json()["code"] == "user_already_exists"


def test_wrong_password_and_validation(client: TestClient, mails: list[dict[str, Any]]) -> None:
    _signup_and_verify(client, mails)
    r = client.post("/v1/auth/login", json={"email": "a@b.co", "password": "nope-nope"})
    assert r.status_code == 400 and r.json()["code"] == "invalid_credentials"
    r = client.post("/v1/auth/login", json={"email": "x@y.zz", "password": "nope-nope"})
    assert r.json()["code"] == "invalid_credentials"
    assert client.post("/v1/auth/signup", json={"email": "bad", "password": "password1"}).json()["code"] == "email_invalid"
    assert client.post("/v1/auth/signup", json={"email": "c@d.co", "password": "short"}).json()["code"] == "weak_password"


def test_login_rate_limit(client: TestClient, mails: list[dict[str, Any]]) -> None:
    codes = [client.post("/v1/auth/login", json={"email": "a@b.co", "password": "wrongpass"}).status_code for _ in range(11)]
    assert codes[:10] == [400] * 10 and codes[10] == 429


def test_old_verification_link_dies_when_someone_signs_up_again(client: TestClient, mails: list[dict[str, Any]]) -> None:
    client.post("/v1/auth/signup", json={"email": "a@b.co", "password": "attacker1"})
    client.post("/v1/auth/signup", json={"email": "a@b.co", "password": "realowner1"})
    assert client.get("/v1/auth/verify-email", params={"token": _token_from(mails[0]["link"])}).status_code == 400
    assert client.get("/v1/auth/verify-email", params={"token": _token_from(mails[1]["link"])}).status_code == 200
    assert client.post("/v1/auth/login", json={"email": "a@b.co", "password": "attacker1"}).status_code == 400
    assert client.post("/v1/auth/login", json={"email": "a@b.co", "password": "realowner1"}).status_code == 200


def test_password_reset(client: TestClient, mails: list[dict[str, Any]]) -> None:
    _signup_and_verify(client, mails)
    old = client.post("/v1/auth/login", json={"email": "a@b.co", "password": "password1"}).json()
    assert client.post("/v1/auth/password/forgot", json={"email": "a@b.co", "lang": "ru"}).json() == {}
    assert client.post("/v1/auth/password/forgot", json={"email": "nobody@b.co"}).json() == {}
    reset = [m for m in mails if m["kind"] == "reset"]
    assert len(reset) == 1 and reset[0]["lang"] == "ru"
    token = _token_from(reset[0]["link"])
    assert "Новый пароль" in client.get("/v1/auth/password/reset", params={"token": token, "lang": "ru"}).text
    assert client.post("/v1/auth/password/reset", data={"token": token, "password": "short"}).status_code == 400
    assert client.post("/v1/auth/password/reset", data={"token": token, "password": "brandnew99"}).status_code == 200
    assert client.post("/v1/auth/password/reset", data={"token": token, "password": "brandnew99"}).status_code == 400
    assert client.post("/v1/auth/login", json={"email": "a@b.co", "password": "brandnew99"}).status_code == 200
    # Changing the password ends other sessions.
    r = client.post("/v1/auth/token", json={"grant_type": "refresh_token", "refresh_token": old["refresh_token"]})
    assert r.status_code == 401


def test_refresh_rotation_and_reuse(client: TestClient, mails: list[dict[str, Any]], monkeypatch: pytest.MonkeyPatch) -> None:
    _signup_and_verify(client, mails)
    s1 = client.post("/v1/auth/login", json={"email": "a@b.co", "password": "password1"}).json()
    s2 = client.post("/v1/auth/token", json={"grant_type": "refresh_token", "refresh_token": s1["refresh_token"]}).json()
    assert s2["refresh_token"] != s1["refresh_token"] and s2["user"]["provider"] == "email"

    # Reusing a rotated token long after rotation ends every session.
    from datetime import timedelta

    import app.accounts as accounts

    real = accounts.utcnow
    monkeypatch.setattr(accounts, "utcnow", lambda: real() + timedelta(minutes=5))
    assert client.post("/v1/auth/token", json={"grant_type": "refresh_token", "refresh_token": s1["refresh_token"]}).status_code == 401
    assert client.post("/v1/auth/token", json={"grant_type": "refresh_token", "refresh_token": s2["refresh_token"]}).status_code == 401


def test_logout(client: TestClient, mails: list[dict[str, Any]]) -> None:
    _signup_and_verify(client, mails)
    s = client.post("/v1/auth/login", json={"email": "a@b.co", "password": "password1"}).json()
    assert client.post("/v1/auth/logout", json={"refresh_token": s["refresh_token"]}).status_code == 200
    assert client.post("/v1/auth/token", json={"grant_type": "refresh_token", "refresh_token": s["refresh_token"]}).status_code == 401


def _apple(monkeypatch: pytest.MonkeyPatch, sub: str = "apple-1", email: str | None = "a@b.co", verified: bool = True) -> list[Any]:
    seen: list[Any] = []

    def fake(token: str, nonce: str | None) -> ProviderIdentity:
        seen.append(nonce)
        return ProviderIdentity("apple", sub, email, verified, None, "com.fidigital.vyntro")

    monkeypatch.setattr("app.routers.auth.verify_apple_token", fake)
    return seen


def test_apple_native_creates_then_reuses_account(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    seen = _apple(monkeypatch)
    body = {"identity_token": "tok", "nonce": "raw-nonce-1234567890", "given_name": "Aysel", "family_name": "M"}
    s1 = client.post("/v1/auth/apple", json=body).json()
    assert seen == [sha256_hex("raw-nonce-1234567890")]
    assert s1["user"]["provider"] == "apple" and s1["user"]["name"] == "Aysel M" and s1["user"]["email"] == "a@b.co"
    s2 = client.post("/v1/auth/apple", json={**body, "given_name": None, "family_name": None}).json()
    assert s2["user"]["id"] == s1["user"]["id"] and s2["user"]["name"] == "Aysel M"


def test_provider_links_to_verified_email_account(client: TestClient, mails: list[dict[str, Any]], monkeypatch: pytest.MonkeyPatch) -> None:
    _signup_and_verify(client, mails)
    email_user = client.post("/v1/auth/login", json={"email": "a@b.co", "password": "password1"}).json()["user"]
    _apple(monkeypatch)
    s = client.post("/v1/auth/apple", json={"identity_token": "t", "nonce": "n" * 20}).json()
    assert s["user"]["id"] == email_user["id"]
    # Email sign-in still works for the same account.
    assert client.post("/v1/auth/login", json={"email": "a@b.co", "password": "password1"}).status_code == 200


def test_provider_takes_over_unconfirmed_signup(client: TestClient, mails: list[dict[str, Any]], monkeypatch: pytest.MonkeyPatch) -> None:
    # Someone signed up with this email but never confirmed it; the real owner signs in with Apple.
    client.post("/v1/auth/signup", json={"email": "a@b.co", "password": "attacker1"})
    _apple(monkeypatch)
    client.post("/v1/auth/apple", json={"identity_token": "t", "nonce": "n" * 20})
    assert client.post("/v1/auth/login", json={"email": "a@b.co", "password": "attacker1"}).status_code == 400
    # The old confirmation link no longer works either.
    assert client.get("/v1/auth/verify-email", params={"token": _token_from(mails[0]["link"])}).status_code == 400


def test_google_browser_flow_with_pkce(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    verifier = "v" * 64
    r = client.get(
        "/v1/auth/google/start",
        params={"redirect_uri": "vyntro://auth-callback", "code_challenge": pkce_challenge(verifier), "code_challenge_method": "S256"},
        follow_redirects=False,
    )
    assert r.status_code == 302
    q = parse_qs(urlsplit(r.headers["location"]).query)
    assert q["redirect_uri"] == ["https://api.test/v1/auth/google/callback"]
    state = q["state"][0]
    nonce = verify_state(state)["n"]  # type: ignore[index]

    monkeypatch.setattr("app.routers.auth.google_exchange_code", lambda code, redirect: "id-token")

    def fake_verify(token: str, expected: str | None) -> ProviderIdentity:
        assert expected == nonce
        return ProviderIdentity("google", "g-1", "g@mail.com", True, "Elvin Q", "google-client")

    monkeypatch.setattr("app.routers.auth.verify_google_token", fake_verify)
    r = client.get("/v1/auth/google/callback", params={"state": state, "code": "abc"}, follow_redirects=False)
    assert r.status_code == 302 and r.headers["location"].startswith("vyntro://auth-callback?code=")
    code = parse_qs(urlsplit(r.headers["location"]).query)["code"][0]

    bad = client.post("/v1/auth/token", json={"grant_type": "authorization_code", "code": code, "code_verifier": "w" * 64})
    assert bad.status_code == 400  # wrong verifier also burns the code
    r = client.get("/v1/auth/google/callback", params={"state": state, "code": "abc"}, follow_redirects=False)
    code = parse_qs(urlsplit(r.headers["location"]).query)["code"][0]
    s = client.post("/v1/auth/token", json={"grant_type": "authorization_code", "code": code, "code_verifier": verifier}).json()
    assert s["user"]["provider"] == "google" and s["user"]["name"] == "Elvin Q"
    assert client.post("/v1/auth/token", json={"grant_type": "authorization_code", "code": code, "code_verifier": verifier}).status_code == 400


def test_browser_flow_rejects_foreign_redirects(client: TestClient) -> None:
    r = client.get(
        "/v1/auth/google/start",
        params={"redirect_uri": "https://evil.example/cb", "code_challenge": pkce_challenge("v" * 64)},
        follow_redirects=False,
    )
    assert r.status_code == 400 and r.json()["code"] == "invalid_redirect"
    assert client.get("/v1/auth/google/callback", params={"state": "forged", "code": "x"}).status_code == 400


def test_apple_web_callback(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    verifier = "z" * 50
    r = client.get(
        "/v1/auth/apple/start",
        params={"redirect_uri": "exp://192.168.1.5:8081/--/auth-callback", "code_challenge": pkce_challenge(verifier)},
        follow_redirects=False,
    )
    state = parse_qs(urlsplit(r.headers["location"]).query)["state"][0]
    _apple(monkeypatch, sub="apple-web", email=None)
    r = client.post(
        "/v1/auth/apple/callback",
        data={"state": state, "id_token": "t", "user": '{"name":{"firstName":"Nigar","lastName":"A"}}'},
        follow_redirects=False,
    )
    assert r.status_code == 303 and r.headers["location"].startswith("exp://192.168.1.5:8081/--/auth-callback?code=")
    code = parse_qs(urlsplit(r.headers["location"]).query)["code"][0]
    s = client.post("/v1/auth/token", json={"grant_type": "authorization_code", "code": code, "code_verifier": verifier}).json()
    assert s["user"] == {"id": s["user"]["id"], "email": None, "provider": "apple", "name": "Nigar A"}


def test_delete_account_revokes_apple_token(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    _apple(monkeypatch)
    monkeypatch.setattr("app.routers.auth.apple_exchange_code", lambda code, cid: "apple-refresh")
    revoked: list[tuple[str, str]] = []
    monkeypatch.setattr("app.routers.account.apple_revoke", lambda tok, cid: revoked.append((tok, cid)) or True)
    s = client.post("/v1/auth/apple", json={"identity_token": "t", "nonce": "n" * 20, "authorization_code": "c"}).json()
    h = {"Authorization": f"Bearer {s['access_token']}"}
    assert client.patch("/v1/me", json={"name": " Leyla "}, headers=h).json()["name"] == "Leyla"
    assert client.delete("/v1/me", headers=h).status_code == 200
    assert revoked == [("apple-refresh", "com.fidigital.vyntro")]
    assert client.get("/v1/me", headers=h).status_code == 401
    assert client.post("/v1/auth/token", json={"grant_type": "refresh_token", "refresh_token": s["refresh_token"]}).status_code == 401
    # Signing in again makes a new account.
    s2 = client.post("/v1/auth/apple", json={"identity_token": "t", "nonce": "n" * 20}).json()
    assert s2["user"]["id"] != s["user"]["id"]


def test_requires_bearer(client: TestClient) -> None:
    assert client.get("/v1/me").json()["code"] == "unauthorized"
    assert client.get("/v1/me", headers={"Authorization": "Bearer junk"}).status_code == 401


def test_providers(client: TestClient) -> None:
    assert client.get("/v1/auth/providers").json() == {"email": True, "apple": True, "appleWeb": True, "google": True}
