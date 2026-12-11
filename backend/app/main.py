import logging
from collections.abc import AsyncIterator, Awaitable, Callable
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, Response
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from sqlalchemy import text

from .config import get_settings
from .db import SessionLocal, create_tables
from .errors import ApiProblem, problem_handler
from .routers import account, admin, ai, auth, referrals, shop

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
log = logging.getLogger("vyntro")

MAX_BODY_BYTES = 8_000_000


def _warn_missing_config() -> None:
    s = get_settings()
    if len(s.jwt_secret) < 32:
        raise RuntimeError("JWT_SECRET must have at least 32 characters.")
    if not s.smtp_configured:
        log.warning("SMTP is not configured: email links are written to the log instead of sent.")
    if not s.google_configured:
        log.warning("Google sign-in is off (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET).")
    if not s.apple_revoke_configured:
        log.warning("Apple token revocation is off (APPLE_TEAM_ID / APPLE_KEY_ID / APPLE_PRIVATE_KEY).")
    if not s.revenuecat_secret_key:
        log.warning("REVENUECAT_SECRET_KEY is not set: every user gets the free AI limits.")


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    _warn_missing_config()
    create_tables()
    yield


app = FastAPI(title="Vyntro API", version="1.0.0", lifespan=lifespan, docs_url=None, redoc_url=None)
app.add_exception_handler(ApiProblem, problem_handler)


@app.exception_handler(RequestValidationError)
async def _validation(_: Request, exc: RequestValidationError) -> JSONResponse:
    return JSONResponse({"code": "invalid_request", "message": "Invalid request.", "errors": exc.errors()[:5]}, status_code=422)


@app.middleware("http")
async def _guard(request: Request, call_next: Callable[[Request], Awaitable[Response]]) -> Response:
    length = request.headers.get("content-length")
    if length and length.isdigit() and int(length) > MAX_BODY_BYTES:
        return JSONResponse({"code": "too_large", "message": "Request too large."}, status_code=413)
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    if request.url.path.startswith(("/v1/auth", "/v1/me", "/v1/ai", "/v1/admin")):
        response.headers.setdefault("Cache-Control", "no-store")
    return response


@app.get("/health")
def health() -> dict[str, str]:
    with SessionLocal() as db:
        db.execute(text("SELECT 1"))
    return {"status": "ok"}


for r in (auth.router, account.router, ai.router, referrals.router, shop.router, admin.router):
    app.include_router(r)
