import os
import tempfile
from collections.abc import Iterator
from typing import Any

_db = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
os.environ.update(
    {
        "DATABASE_URL": f"sqlite:///{_db.name}",
        "REDIS_URL": "",
        "JWT_SECRET": "test-secret-" + "x" * 40,
        "PUBLIC_URL": "https://api.test",
        "SMTP_HOST": "",
        "GOOGLE_CLIENT_ID": "google-client",
        "GOOGLE_CLIENT_SECRET": "google-secret",
        "APPLE_CLIENT_IDS": "com.fidigital.vyntro",
        "APPLE_SERVICES_ID": "com.fidigital.vyntro.web",
        "REVENUECAT_SECRET_KEY": "",
        "REQUIRE_EMAIL_VERIFICATION": "true",
    }
)

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from app import emailer  # noqa: E402
from app.db import Base, engine  # noqa: E402
from app.main import app  # noqa: E402
from app.store import store  # noqa: E402


@pytest.fixture(autouse=True)
def _clean() -> Iterator[None]:
    Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)
    store.clear()  # type: ignore[union-attr]
    yield


@pytest.fixture
def client() -> Iterator[TestClient]:
    with TestClient(app) as c:
        yield c


@pytest.fixture
def mails(monkeypatch: pytest.MonkeyPatch) -> list[dict[str, Any]]:
    sent: list[dict[str, Any]] = []

    def fake(to: str, kind: str, link: str, lang: str | None, hours: int) -> None:
        sent.append({"to": to, "kind": kind, "link": link, "lang": lang})

    monkeypatch.setattr(emailer, "send_link_email", fake)
    monkeypatch.setattr("app.routers.auth.send_link_email", fake)
    return sent
