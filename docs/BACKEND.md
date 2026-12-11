# Vyntro server

The app is offline-first. The server in [`backend/`](../backend) adds accounts and the online features:

- **Accounts:** email + password (with email confirmation and password reset), Sign in with Apple, Google.
- **AI:** food photo scan and the coach, through the Claude API, with monthly quotas per account.
- **Referrals:** invite codes; both friends get a store offer code.
- **Shop:** a curated affiliate catalog.

Stack: Python 3.12+, FastAPI, PostgreSQL, Redis (rate limits and caches), run with Docker Compose.

The app finds the server through one variable. Without it, sign-in and every online feature stay hidden:

```bash
# .env.local (app)
EXPO_PUBLIC_API_URL=https://api.vyntro.app
```

Production EAS builds fail without it (`scripts/check-build-env.js`).

App code: `src/services/api/` (client, types, config), `src/services/auth/` (`authService`, `session`), `src/state/authStore.ts`.

## Run it

### Locally (SQLite, no Docker)

```bash
cd backend
python3 -m venv .venv && .venv/bin/pip install -e '.[dev]'
cp .env.example .env          # set at least JWT_SECRET
.venv/bin/uvicorn app.main:app --reload --host 0.0.0.0
.venv/bin/python -m pytest    # tests
```

Point the app at your computer's LAN address, for example `EXPO_PUBLIC_API_URL=http://192.168.1.20:8000`. Without SMTP, confirmation and reset links are written to the server log.

### Production (Docker Compose: API + PostgreSQL + Redis)

```bash
cd backend
cp .env.example .env    # fill it in (see below)
docker compose up -d --build
curl http://127.0.0.1:8000/health   # {"status":"ok"}
```

The API listens on `127.0.0.1:8000` only. Put an HTTPS reverse proxy in front of it, for example Caddy:

```
api.vyntro.app {
  reverse_proxy 127.0.0.1:8000
  request_body { max_size 8MB }
}
```

Run `docker compose exec api python -m app.cli cleanup` daily (cron) to remove expired sessions and links.

Tables are created on start. When the schema changes later, add migrations (Alembic) before deploying the change.

## Configuration (`backend/.env`)

| Variable | Needed for | Notes |
|---|---|---|
| `JWT_SECRET` | everything | At least 32 random characters. Changing it signs everyone out. |
| `POSTGRES_PASSWORD` | Docker Compose | |
| `PUBLIC_URL` | email links, Google/Apple web sign-in | The public HTTPS address, e.g. `https://api.vyntro.app`. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | email confirmation, password reset | Any SMTP provider (Postmark, Amazon SES, Mailgun, Zoho…). |
| `REQUIRE_EMAIL_VERIFICATION` | email sign-up | `true` by default: new email accounts confirm their address before signing in. |
| `APPLE_CLIENT_IDS` | Sign in with Apple | Bundle id `com.fidigital.vyntro`; add `host.exp.Exponent` to test in Expo Go. |
| `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` | revoking Apple tokens on account deletion | Key "Vyntro apple sign", Key ID `6UX5U7ZG24`. Paste the `.p8` contents with newlines as `\n`, or mount the file and set `APPLE_PRIVATE_KEY_FILE`. |
| `APPLE_SERVICES_ID` | Apple sign-in on Android | Optional. Without it the Apple button is hidden on Android. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in | Without them the Google button is hidden. |
| `ANTHROPIC_API_KEY` | AI coach and food scan | `AI_MODEL` (default `claude-opus-5-5`) and `AI_EFFORT` (default `low`) can be changed. |
| `REVENUECAT_SECRET_KEY` | AI limits for Pro and Lifetime | RevenueCat → API keys → secret key (v1). Without it every account gets the free limits. |
| `REFERRAL_LINK_BASE` | referral links | Default `https://vyntro.app/r/`. |

The server logs a warning on start for each feature that is not configured.

## Sign-in setup

### Email
Set the SMTP variables. Emails go out in the app's language (en, ru, az, tr). Links in them open small pages on the server: one confirms the email, the other sets a new password.

### Sign in with Apple (iOS, native)
1. Apple Developer → Identifiers → `com.fidigital.vyntro` → enable **Sign in with Apple** (the `expo-apple-authentication` plugin and `ios.usesAppleSignIn` are already in app.json).
2. Apple Developer → Keys: the key "Vyntro apple sign" (`6UX5U7ZG24`) with Sign in with Apple enabled. Put `APPLE_TEAM_ID`, `APPLE_KEY_ID` and the `.p8` contents in `.env`.

The app sends Apple's identity token, the raw nonce (Apple got its SHA-256) and the authorization code. The server checks the token's signature, audience and nonce, and exchanges the code for an Apple refresh token. It keeps that token encrypted, only to revoke it when the account is deleted, as App Store guideline 5.1.1(v) requires.

### Apple on Android (optional)
Create a **Services ID** (e.g. `com.fidigital.vyntro.web`) with Sign in with Apple. Domain: your server's host. Return URL: `<PUBLIC_URL>/v1/auth/apple/callback`. Set `APPLE_SERVICES_ID`.

### Google
1. Google Cloud Console → APIs & Services → OAuth consent screen: set it up and publish it.
2. Credentials → Create OAuth client → **Web application**. Authorized redirect URI: `<PUBLIC_URL>/v1/auth/google/callback`.
3. Put the client id and secret in `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`.

The app opens `<server>/v1/auth/google/start` in the system browser with a PKCE challenge. The server signs in with Google and sends the browser back to `vyntro://auth-callback?code=…`. The app then exchanges the code plus its PKCE verifier for a session. The Google client secret stays on the server.

### Linking accounts
Apple and Google accounts are linked to an existing account with the same email only when the provider says the email is verified. If that account's email was never confirmed, its password is removed: whoever set it never proved they own the inbox.

## Sessions

- Access token: a JWT, valid 60 minutes (`ACCESS_TOKEN_TTL_MINUTES`), sent as `Authorization: Bearer …`.
- Refresh token: random, valid 60 days (`REFRESH_TOKEN_TTL_DAYS`), rotated on every use. Reusing a rotated token ends every session of that account. The app refreshes in one place so parallel requests never race (`src/services/auth/session.ts`).
- The app keeps the session in expo-sqlite's key-value store (app-private storage).
- Changing the password ends all other sessions. Deleting the account deletes everything stored for it.

## Endpoints (v1)

All bodies are JSON unless noted. Errors look like `{"code": "...", "message": "..."}`. The app maps the `code` to translated messages.

### Accounts

| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/v1/auth/providers` | – | `{email, apple, appleWeb, google}`: which buttons to show |
| POST | `/v1/auth/signup` | `{email, password, name?, lang?}` | `{status: "confirmEmail"}` or `{status: "signedIn", session}` |
| POST | `/v1/auth/login` | `{email, password}` | session |
| POST | `/v1/auth/password/forgot` | `{email, lang?}` | `{}` (always, so it can't reveal which emails exist) |
| GET | `/v1/auth/verify-email?token=` | – | HTML page |
| GET/POST | `/v1/auth/password/reset` | form | HTML page with the new-password form |
| POST | `/v1/auth/apple` | `{identity_token, nonce, authorization_code?, given_name?, family_name?}` | session |
| GET | `/v1/auth/google/start`, `/v1/auth/apple/start` | `redirect_uri, code_challenge, code_challenge_method=S256` | redirect to the provider |
| POST | `/v1/auth/token` | `{grant_type: "authorization_code", code, code_verifier}` or `{grant_type: "refresh_token", refresh_token}` | session |
| POST | `/v1/auth/logout` | `{refresh_token}` | `{}` |
| GET / PATCH / DELETE | `/v1/me` | PATCH: `{name}` | the account / `{}` after deletion |

Session: `{access_token, token_type, expires_at (epoch seconds), refresh_token, user: {id, email, provider, name}}`.

Error codes: `invalid_credentials`, `user_already_exists`, `email_not_confirmed`, `weak_password`, `email_invalid`, `invalid_grant`, `unauthorized`, `rate_limited` (429, with `Retry-After`).

### AI (signed-in only)

| Method | Path | Request | Response |
|---|---|---|---|
| POST | `/v1/ai/food-scan` | `FoodScanRequest` (JPEG/PNG/WebP, max 3 MB) | `FoodScanResponse` + `remaining` |
| POST | `/v1/ai/coach` | `CoachRequest` | `CoachResponse` + `remaining` |
| GET | `/v1/ai/usage` | – | `{tier, month, coach: {used, limit}, foodScan: {used, limit}}` |

Types: `src/services/api/types.ts`. Requests the model declines return `422 ai_declined`; a used-up quota returns `429 quota_exceeded` with `tier` and `limit`.

### Referrals and shop

| Method | Path | Request | Response |
|---|---|---|---|
| POST | `/v1/referrals/code` | `{installId}` | `ReferralCodeResponse` |
| POST | `/v1/referrals/redeem` | `{installId, code}` | `RedeemReferralResponse` |
| GET | `/v1/referrals/rewards?installId=` | – | `{rewards: [{offerCode, createdAt}]}`: the inviter's offer codes |
| GET | `/v1/shop/catalog?lang=&region=` | – | `ShopCatalogResponse` |

The app sends `X-Platform: ios|android`, so offer codes match the user's store.

## AI quotas

The tier comes from RevenueCat, never from the app. The app logs in to RevenueCat with the account id (`purchases.identify` in `src/services/purchases.ts`), so purchases follow the account. The server looks up the `pro` entitlement (no expiration date = Lifetime) and caches the answer for 5 minutes.

| Tier | AI coach / month | AI food scans / month |
|---|---|---|
| Free | 5 | 5 |
| Pro | 100 | 100 |
| Lifetime | 20 | 20 |

These match `TIER_LIMITS` in `src/domain/pro.ts` and `AI_LIMITS` in `backend/app/entitlements.py`: change both together. Months are calendar months in UTC. A use is counted only when the answer succeeds.

How the AI is prompted:
- Each request asks Claude for JSON matching a schema (structured outputs), and the server checks and clamps the values before returning them.
- The coach answers only from the on-device summary. It is cautious, gives no medical advice and promises no results. The user's question can't change these rules.
- If the model declines a request, the API retries it on a fallback model (`fallbacks: "default"`).
- Photos and summaries are not stored on the server.

## Referrals: a discount for both friends
Neither App Store nor Google Play has built-in referrals, so the server hands out **one-time offer codes**:
1. In App Store Connect / Play Console, create one-time offer codes. For example, 1,000 codes for "first month free" for invitees and some for inviters.
2. Import them, one code per line:
   ```bash
   docker compose exec api python -m app.cli import-offer-codes --kind invitee --platform ios /path/codes.txt
   docker compose exec api python -m app.cli import-offer-codes --kind inviter --platform ios /path/rewards.txt
   docker compose exec api python -m app.cli offer-codes-left
   ```
3. `/referrals/redeem` rejects the user's own code and codes already used. On success the invitee gets an offer code (the app opens the store's redemption with it), and the inviter gets one from the inviter pool, listed at `/referrals/rewards`.

The app doesn't call `/referrals/rewards` yet.

## Shop (affiliate)
Products live in the database, so they change without an app update:

```bash
docker compose exec api python -m app.cli import-shop /path/shop.json
```

```json
[
  {
    "id": "adj-dumbbells-1",
    "category": "home_equipment",
    "partner": "Partner name",
    "url": "https://partner.example/product?aff=vyntro",
    "imageUrl": "https://…",
    "price": "149 ₼",
    "translations": {
      "en": {"title": "Adjustable dumbbells", "description": "2–24 kg"},
      "az": {"title": "Tənzimlənən hantellər", "description": "2–24 kq"}
    },
    "regions": ["AZ"],
    "equipment": ["home"],
    "goals": ["muscle"]
  }
]
```

Products missing from a later import are hidden. Every URL must be the **partner's affiliate link**. The app labels them as affiliate links, as App Store rules and consumer-protection law require.

## Admin API (for the fidigital admin panel)

Set `ADMIN_API_KEY` to a long random string (`python -c "import secrets; print(secrets.token_urlsafe(48))"`). Every request must send it as `X-Admin-Key`; without the setting the routes answer 404. The fidigital panel calls these server to server, so the key never reaches a browser. No password hashes or tokens are returned.

| Method | Path | Response |
|---|---|---|
| GET | `/v1/admin/overview?days=30` | user totals, new and active users, daily sign-ups, sign-in methods, AI use this month, referrals and offer-code pool, shop counts |
| GET | `/v1/admin/users?q=&page=&per=` | users, newest first: email, name, sign-in methods, last seen, AI requests this month |
| GET | `/v1/admin/users/{id}` | one user: linked accounts, sessions, recent sign-ins, AI use by month |
| GET | `/v1/admin/shop` | every shop product, active or not |
| PATCH | `/v1/admin/shop/{id}` | `{active}`: show or hide a product |

"Last seen" is the newest session row: one is written at each sign-in and each token refresh (hourly while the app is open).

## Privacy checklist before going live
The privacy policy (`src/data/privacy/*.json`, all four languages) covers the server: accounts on our own server (section 3), RevenueCat with the account id (section 8), the AI coach and food scanner with Anthropic as processor (section 9), invite codes (section 10) and shop affiliate links (section 11). After editing it, run `npm run privacy:html` and upload `docs/privacy-policy*.html` again.

Still to do:
- Update the App Store "App Privacy" answers: add User ID and Email (account), Health & Fitness and Photos (sent only for the AI features, not used for tracking), and Purchase History (RevenueCat).
- Show a consent prompt before the first AI request (the coach summary or a food photo) is sent. Apple requires the user's permission before health and fitness data goes to a third party (guideline 5.1.2 and 5.1.3).
