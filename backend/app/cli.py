"""Admin commands.

    python -m app.cli import-shop shop.json
    python -m app.cli import-offer-codes --kind invitee --platform ios codes.txt
    python -m app.cli offer-codes-left
    python -m app.cli cleanup
    python -m app.cli create-demo review@fabo-soft.com 'S0me-Password'
"""

import argparse
import json
import sys
from datetime import timedelta

from sqlalchemy import delete, func, or_, select

from .db import SessionLocal, create_tables, utcnow
from .security import hash_password
from .models import User, OfferCode, OneTimeToken, RefreshToken, ShopProduct

CATEGORIES = {"home_equipment", "gym_accessories", "supplements", "apparel"}


def import_shop(path: str) -> None:
    """Upserts products from a JSON list. Products missing from the file are deactivated."""
    with open(path, encoding="utf-8") as f:
        items = json.load(f)
    seen = set()
    with SessionLocal() as db:
        for i, it in enumerate(items):
            if it["category"] not in CATEGORIES:
                sys.exit(f"{it['id']}: unknown category {it['category']}")
            if not it.get("translations", {}).get("en", {}).get("title"):
                sys.exit(f"{it['id']}: an English title is required")
            p = db.get(ShopProduct, it["id"]) or ShopProduct(id=it["id"])
            p.category = it["category"]
            p.partner = it["partner"]
            p.url = it["url"]
            p.image_url = it.get("imageUrl")
            p.price = it.get("price")
            p.translations = it["translations"]
            p.regions = [r.upper() for r in it["regions"]] if it.get("regions") else None
            p.equipment = it.get("equipment")
            p.goals = it.get("goals")
            p.active = it.get("active", True)
            p.sort = it.get("sort", i)
            p.updated_at = utcnow()
            db.add(p)
            seen.add(p.id)
        for p in db.scalars(select(ShopProduct)):
            if p.id not in seen and p.active:
                p.active = False
                p.updated_at = utcnow()
        db.commit()
    print(f"Imported {len(seen)} products.")


def import_offer_codes(path: str, kind: str, platform: str) -> None:
    with open(path, encoding="utf-8") as f:
        codes = {line.strip() for line in f if line.strip()}
    added = 0
    with SessionLocal() as db:
        existing = set(db.scalars(select(OfferCode.code).where(OfferCode.code.in_(codes))))
        for c in sorted(codes - existing):
            db.add(OfferCode(code=c, kind=kind, platform=platform))
            added += 1
        db.commit()
    print(f"Added {added} codes ({len(codes) - added} were already there).")


def offer_codes_left() -> None:
    with SessionLocal() as db:
        rows = db.execute(
            select(OfferCode.kind, OfferCode.platform, func.count())
            .where(OfferCode.assigned_install_id.is_(None))
            .group_by(OfferCode.kind, OfferCode.platform)
        ).all()
    for kind, platform, n in rows:
        print(f"{kind:8} {platform:8} {n}")
    if not rows:
        print("No unused offer codes.")


def cleanup() -> None:
    """Removes expired sessions and links. Run daily (cron)."""
    now = utcnow()
    with SessionLocal() as db:
        a = db.execute(delete(RefreshToken).where(or_(RefreshToken.expires_at < now, RefreshToken.revoked_at < now - timedelta(days=7)))).rowcount
        b = db.execute(delete(OneTimeToken).where(OneTimeToken.expires_at < now - timedelta(days=1))).rowcount
        db.commit()
    print(f"Removed {a} sessions and {b} links.")


def create_demo(email: str, password: str, name: str) -> None:
    """A ready-to-use email account (already confirmed), e.g. for App Store review. Re-running resets the password."""
    email = email.strip().lower()
    if len(password) < 8:
        sys.exit("The password must be at least 8 characters.")
    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email)) or User(email=email)
        user.email_verified = True
        user.password_hash = hash_password(password)
        user.name = name
        db.add(user)
        db.commit()
    print(f"Demo account ready: {email}")


def main() -> None:
    parser = argparse.ArgumentParser(prog="python -m app.cli")
    sub = parser.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("import-shop")
    p.add_argument("path")
    p = sub.add_parser("import-offer-codes")
    p.add_argument("path")
    p.add_argument("--kind", choices=["invitee", "inviter"], required=True)
    p.add_argument("--platform", choices=["ios", "android"], required=True)
    sub.add_parser("offer-codes-left")
    sub.add_parser("cleanup")
    p = sub.add_parser("create-demo")
    p.add_argument("email")
    p.add_argument("password")
    p.add_argument("--name", default="App Review")
    args = parser.parse_args()
    create_tables()
    if args.cmd == "import-shop":
        import_shop(args.path)
    elif args.cmd == "import-offer-codes":
        import_offer_codes(args.path, args.kind, args.platform)
    elif args.cmd == "offer-codes-left":
        offer_codes_left()
    elif args.cmd == "create-demo":
        create_demo(args.email, args.password, args.name)
    else:
        cleanup()


if __name__ == "__main__":
    main()
