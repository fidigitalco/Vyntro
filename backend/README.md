# Vyntro server

FastAPI + PostgreSQL + Redis: accounts (email, Apple, Google), AI food scan and coach (Claude API), referrals, shop.

```bash
python3 -m venv .venv && .venv/bin/pip install -e '.[dev]'
cp .env.example .env              # set at least JWT_SECRET
.venv/bin/uvicorn app.main:app --reload --host 0.0.0.0
.venv/bin/python -m pytest
```

Production: `docker compose up -d --build`. Setup, configuration and endpoints: [docs/BACKEND.md](../docs/BACKEND.md).
