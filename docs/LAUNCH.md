# Vyntro — buraxılış üçün doldurulacaqlar

Hər boş xananı (`____`) doldur. ✅ işarəli maddələr artıq tətbiqdə hazırdır.

## 1. Sənin verməli olduğun məlumatlar

| # | Nə | Harada istifadə olunur | Dəyər |
|---|----|------------------------|-------|
| 1 | Developer / şirkət adı | Məxfilik siyasəti, App Store | ✅ Fabo Soft |
| 2 | Əlaqə e-poçtu | Məxfilik siyasəti, dəstək | ✅ info@fabo-soft.com |
| 3 | Vyntro serverinin ünvanı (`backend/`), məs. `https://api.vyntro.app` | Giriş, Log out, AI, referral, shop | `____` |
| 4 | Apple Team ID (Apple Developer → Membership) | Serverin `.env` faylı | `____` |
| 5 | RevenueCat iOS public API key | Pro alışları | `____` |
| 6 | Məxfilik siyasətinin linki | App Store Connect | Təklif: `https://fabo-soft.com/vyntro/privacy` |
| 7 | Dəstək (Support) linki | App Store Connect | Təklif: `https://fabo-soft.com/vyntro` |
| 8 | Test hesabı (e-poçt + parol) App Review üçün | App Store Connect → App Review | `____` / `____` |

1 və 2 artıq məxfilik siyasətinin 4 dilinə yazılıb. 6 üçün `docs/privacy-policy*.html` fayllarını (en, ru, az, tr) fabo-soft.com saytına yüklə. Məsələn, `privacy-policy.html` faylı `https://fabo-soft.com/vyntro/privacy` ünvanında açılsın. 7-ci link üçün tətbiq haqqında qısa məlumatı və info@fabo-soft.com ünvanını göstərən sadə bir səhifə kifayətdir.

Açarları build-ə əlavə etmək:

```bash
npx eas-cli env:create --environment production --name EXPO_PUBLIC_API_URL --value <3> --visibility plaintext
npx eas-cli env:create --environment production --name EXPO_PUBLIC_REVENUECAT_IOS_KEY --value <5> --visibility plaintext
```

Server ünvanı olmadan production build qəsdən dayanır, çünki giriş və Log out işləməzdi.

## 2. Server quraşdırması (`backend/`, ətraflı: `docs/BACKEND.md`)
- [ ] VPS-də `backend/.env.example` faylını `.env` kimi kopyala və doldur: `JWT_SECRET`, `POSTGRES_PASSWORD`, `PUBLIC_URL`.
- [ ] `docker compose up -d --build` (API + PostgreSQL + Redis). Qarşısına HTTPS proxy qoy (Caddy və ya nginx).
- [ ] SMTP (təsdiq və şifrə sıfırlama emailləri üçün): `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`.
- [ ] Apple: `APPLE_TEAM_ID`, `APPLE_KEY_ID=6UX5U7ZG24` və `AuthKey_6UX5U7ZG24.p8` faylının məzmunu (`APPLE_PRIVATE_KEY`). Bu olmadan hesab silinəndə Apple tokeni ləğv olunmaz.
- [ ] Google Cloud Console → OAuth client (Web application). Redirect URI: `<server>/v1/auth/google/callback`. `GOOGLE_CLIENT_ID` və `GOOGLE_CLIENT_SECRET`.
- [ ] `ANTHROPIC_API_KEY` (AI coach və food scan) və `REVENUECAT_SECRET_KEY` (Pro istifadəçilərin AI limitləri üçün).
- [ ] `https://<server>/health` açılır və `{"status":"ok"}` qaytarır.

## 3. App Store Connect
- [ ] Apple Developer → Identifiers → `com.fidigital.vyntro` → **Sign in with Apple** aktiv.
- [ ] App Store Connect → New App: Name **Vyntro**, Bundle ID `com.fidigital.vyntro`, SKU `vyntro-ios`, Primary Language English.
- [ ] In-App Purchases (RevenueCat-də `pro` entitlement-ə bağla):

| Məhsul | Növ | Qiymət | Product ID |
|---|---|---|---|
| Pro Monthly | Auto-renewable (1 ay) | $2.99 | `vyntro_pro_monthly` |
| Pro Yearly | Auto-renewable (1 il) | $19.99 | `vyntro_pro_yearly` |
| Lifetime | Non-consumable | $49.99 | `vyntro_lifetime` |

- [ ] RevenueCat → Offerings → "default" offering: Monthly, Annual və Lifetime paketləri.


## 4. Build və yükləmə
Öz terminalında (Apple ID ilə bir dəfə daxil olmaq istəyəcək):

```bash
npx eas-cli build --platform ios --profile production
npx eas-cli submit --platform ios --latest
```

---

## 5. App Store mətnləri (kopyala və yapışdır)

**Name:** Vyntro

**Subtitle (30):** AI workout & macro tracker

**Promotional text (170):**
Plan your week on a calendar, log every set and hit your calories and protein. Your workouts and food log stay on your device.

**Keywords (100):**
gym,fitness,strength,training,calorie,protein,ai,coach,progress,weight,diet,log,plan,lifting,muscle

**Category:** Health & Fitness (secondary: Lifestyle)

**Description:**

Vyntro is a strength-training log and nutrition tracker built for people who train seriously.

TRAIN WITH A PLAN
• Pick a recommended plan or build your own program
• Calendar view: tap any day to write that day's workout
• Log sets, reps, weight and RPE in seconds, with a rest timer
• Personal records and progression for every exercise

EAT FOR YOUR GOAL
• Calorie, protein, carb and fat targets calculated for you
• Fast food diary with your own foods and copy-from-yesterday
• Water tracking

SEE YOUR PROGRESS
• Body weight trend, measurements and private progress photos
• Weekly report and muscle-volume insights
• Optional Apple Health sync

ASK THE AI COACH
• Ask about your training or nutrition and get an answer based on your own numbers
• Cautious, practical suggestions, never medical advice

PRIVATE BY DESIGN
Your workouts, food log, measurements and photos stay on your device. The optional AI coach sends only a short training and nutrition summary when you ask it a question. No ads, no tracking.

VYNTRO PRO
The free version covers daily logging: workouts, the exercise library and calorie and macro tracking are unlimited. Pro adds unlimited programs, full workout history, more progress photos and measurements, advanced statistics, the detailed weekly report and more AI coach questions each month.
• Pro Monthly — $2.99 / month
• Pro Yearly — $19.99 / year
• Lifetime — $49.99 one-time

Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel in your App Store account settings.

Terms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy Policy: https://fabo-soft.com/vyntro/privacy

Vyntro is for general fitness tracking and is not medical advice.

## 6. App Privacy (App Store Connect → App Privacy)
- **Tracking:** No
- **Contact Info → Email Address:** collected, linked to user, purpose: App Functionality
- **Contact Info → Name:** collected (only from Apple/Google sign-in), linked, App Functionality
- **Identifiers → User ID:** collected, linked, App Functionality
- **Purchases → Purchase History:** collected (RevenueCat), App Functionality
- **Health & Fitness → Health** (çəki, boy) və **Fitness** (məşq, qidalanma xülasəsi): collected, linked, App Functionality. Səbəb: AI coach sual veriləndə xülasəni serverə və Anthropic-ə göndərir.
- **User Content → Other User Content** (AI coach sualı): collected, linked, App Functionality
- Progress şəkilləri, tam qida jurnalı, ölçülər: **not collected**, çünki cihazda qalır.

**Age rating:** sorğudakı bütün suallara "None" cavabı ver. Məxfilik siyasətində tətbiq 13 yaşdan kiçiklər üçün deyil deyə yazılıb.

## Google Drive backup (optional)

1. Google Cloud Console → APIs & Services → enable **Google Drive API**.
2. OAuth consent screen: add the scope `.../auth/drive.file` (non-sensitive, no Google review needed), publish the app.
3. Credentials → Create OAuth client → **iOS**, bundle id `com.fidigital.vyntro`.
4. Put the client id in `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID` (`.env.local` and EAS env), then `npx expo prebuild --platform ios` and rebuild — `app.config.js` adds the redirect URL scheme.
Without it, the Google Drive section in Data & backup stays hidden. Android is not covered yet.
