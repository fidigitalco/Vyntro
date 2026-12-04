"""Rate limits and a small cache: in Redis when REDIS_URL is set, else in this process."""

import json
import threading
import time
from typing import Any

from fastapi import Request

from .config import get_settings
from .errors import ApiProblem

try:
    import redis
except ImportError:  # pragma: no cover
    redis = None  # type: ignore[assignment]


class _MemoryStore:
    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._counters: dict[str, tuple[int, float]] = {}
        self._values: dict[str, tuple[str, float]] = {}

    def incr(self, key: str, window: int) -> int:
        now = time.time()
        with self._lock:
            count, reset = self._counters.get(key, (0, now + window))
            if now >= reset:
                count, reset = 0, now + window
            count += 1
            self._counters[key] = (count, reset)
            if len(self._counters) > 100_000:
                self._counters = {k: v for k, v in self._counters.items() if v[1] > now}
            return count

    def get(self, key: str) -> str | None:
        with self._lock:
            item = self._values.get(key)
            if not item or item[1] < time.time():
                return None
            return item[0]

    def set(self, key: str, value: str, ttl: int) -> None:
        with self._lock:
            self._values[key] = (value, time.time() + ttl)

    def delete(self, key: str) -> None:
        with self._lock:
            self._values.pop(key, None)

    def clear(self) -> None:
        with self._lock:
            self._counters.clear()
            self._values.clear()


class _RedisStore:
    def __init__(self, url: str) -> None:
        self._r = redis.Redis.from_url(url, decode_responses=True, socket_timeout=2)

    def incr(self, key: str, window: int) -> int:
        pipe = self._r.pipeline()
        pipe.incr(key)
        pipe.expire(key, window, nx=True)
        return int(pipe.execute()[0])

    def get(self, key: str) -> str | None:
        return self._r.get(key)  # type: ignore[return-value]

    def set(self, key: str, value: str, ttl: int) -> None:
        self._r.set(key, value, ex=ttl)

    def delete(self, key: str) -> None:
        self._r.delete(key)

    def clear(self) -> None:  # pragma: no cover - tests use memory
        pass


def _make_store() -> _MemoryStore | _RedisStore:
    url = get_settings().redis_url
    if url and redis is not None:
        return _RedisStore(url)
    return _MemoryStore()


store = _make_store()


def cache_get(key: str) -> Any:
    try:
        raw = store.get("cache:" + key)
    except Exception:  # noqa: BLE001 - a cache outage must not break requests
        return None
    return json.loads(raw) if raw else None


def cache_set(key: str, value: Any, ttl: int) -> None:
    try:
        store.set("cache:" + key, json.dumps(value), ttl)
    except Exception:  # noqa: BLE001
        pass


def cache_delete(key: str) -> None:
    try:
        store.delete("cache:" + key)
    except Exception:  # noqa: BLE001
        pass


def client_ip(request: Request) -> str:
    # Behind a proxy, run uvicorn with --proxy-headers so this is the real client address.
    return request.client.host if request.client else "unknown"


def limit(bucket: str, key: str, max_calls: int, window_seconds: int) -> None:
    """Raises 429 after max_calls in the window. Fails open if Redis is down."""
    try:
        count = store.incr(f"rl:{bucket}:{key}", window_seconds)
    except Exception:  # noqa: BLE001
        return
    if count > max_calls:
        raise ApiProblem(429, "rate_limited", "Too many requests. Try again later.", retry_after=window_seconds)
