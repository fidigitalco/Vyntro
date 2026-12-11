"""Server settings, read from environment variables (or a .env file next to the app)."""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # --- Core ---
    database_url: str = "sqlite:///./vyntro.db"
    # Optional. Without it rate limits and caches are kept in this process only,
    # which is fine for one instance but not for several.
    redis_url: str = ""
    # Public base URL of this server, used in email links and OAuth callbacks.
    public_url: str = "http://localhost:8000"
    # At least 32 random bytes, e.g. `python -c "import secrets; print(secrets.token_urlsafe(48))"`.
    jwt_secret: str
    access_token_ttl_minutes: int = 60
    refresh_token_ttl_days: int = 60
    # URL schemes the app may be sent back to after Google/Apple web sign-in.
    app_redirect_schemes: str = "vyntro,exp"

    # --- Email (verification and password reset) ---
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_user: str = ""
    smtp_password: str = ""
    smtp_from: str = "Vyntro <no-reply@vyntro.app>"
    smtp_starttls: bool = True
    # New email accounts must click the link in the email before they can sign in.
    require_email_verification: bool = True

    # --- Sign in with Apple ---
    # Audiences accepted in Apple identity tokens: the iOS bundle id, plus
    # host.exp.Exponent for Expo Go, plus the Services ID used for web sign-in.
    apple_client_ids: str = "com.fidigital.vyntro"
    # Services ID for the web flow (Android). Empty: Apple sign-in on Android is off.
    apple_services_id: str = ""
    # Key for Apple's token endpoint (Certificates, IDs & Profiles → Keys).
    # Needed to revoke Apple tokens when an account is deleted, as App Store
    # guideline 5.1.1(v) requires.
    apple_team_id: str = ""
    apple_key_id: str = ""
    # The .p8 file's contents (newlines may be written as \n), or a path in apple_private_key_file.
    apple_private_key: str = ""
    apple_private_key_file: str = ""

    # --- Google ---
    google_client_id: str = ""
    google_client_secret: str = ""

    # --- AI (Claude API). The key is read from ANTHROPIC_API_KEY by the SDK. ---
    ai_model: str = "claude-opus-5-5"
    ai_effort: str = "low"
    ai_timeout_seconds: float = 40.0
    max_image_bytes: int = 3_000_000

    # --- RevenueCat: the server looks up a user's tier here. Never trust the app's claim. ---
    revenuecat_secret_key: str = ""
    revenuecat_entitlement: str = "pro"

    # --- Admin API (/v1/admin), read by the fidigital admin panel ---
    # A long random string sent in the X-Admin-Key header. Empty: the admin API is off (404).
    admin_api_key: str = ""

    # --- Referrals ---
    referral_link_base: str = "https://vyntro.app/r/"

    @property
    def redirect_schemes(self) -> list[str]:
        return [s.strip() for s in self.app_redirect_schemes.split(",") if s.strip()]

    @property
    def apple_audiences(self) -> list[str]:
        ids = [s.strip() for s in self.apple_client_ids.split(",") if s.strip()]
        if self.apple_services_id and self.apple_services_id not in ids:
            ids.append(self.apple_services_id)
        return ids

    @property
    def apple_key(self) -> str:
        if self.apple_private_key:
            return self.apple_private_key.replace("\\n", "\n")
        if self.apple_private_key_file:
            with open(self.apple_private_key_file, encoding="utf-8") as f:
                return f.read()
        return ""

    @property
    def smtp_configured(self) -> bool:
        return bool(self.smtp_host)

    @property
    def google_configured(self) -> bool:
        return bool(self.google_client_id and self.google_client_secret)

    @property
    def apple_revoke_configured(self) -> bool:
        return bool(self.apple_team_id and self.apple_key_id and self.apple_key)


@lru_cache
def get_settings() -> Settings:
    return Settings()  # type: ignore[call-arg]
