from fastapi import Request
from fastapi.responses import JSONResponse


class ApiProblem(Exception):
    """An error the app can map to a translated message: {"code": ..., "message": ...}."""

    def __init__(self, status: int, code: str, message: str = "", **extra: object) -> None:
        super().__init__(message or code)
        self.status = status
        self.code = code
        self.message = message or code
        self.extra = extra


async def problem_handler(_: Request, exc: Exception) -> JSONResponse:
    assert isinstance(exc, ApiProblem)
    headers = {"Retry-After": str(exc.extra["retry_after"])} if "retry_after" in exc.extra else None
    return JSONResponse({"code": exc.code, "message": exc.message, **exc.extra}, status_code=exc.status, headers=headers)
