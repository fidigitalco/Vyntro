"""Verification and password-reset emails in the app's four languages."""

import html
import logging
import smtplib
from email.message import EmailMessage

from .config import get_settings

log = logging.getLogger("vyntro.email")

LANGS = ("en", "ru", "az", "tr")

_TEXT = {
    "verify": {
        "en": ("Confirm your Vyntro email", "Tap the button to confirm your email and finish creating your Vyntro account.", "Confirm email"),
        "ru": ("Подтвердите email в Vyntro", "Нажмите кнопку, чтобы подтвердить email и завершить создание аккаунта Vyntro.", "Подтвердить email"),
        "az": ("Vyntro e-poçtunuzu təsdiqləyin", "E-poçtunuzu təsdiqləmək və Vyntro hesabını yaratmağı bitirmək üçün düyməyə toxunun.", "E-poçtu təsdiqlə"),
        "tr": ("Vyntro e-postanı doğrula", "E-postanı doğrulamak ve Vyntro hesabını oluşturmayı tamamlamak için düğmeye dokun.", "E-postayı doğrula"),
    },
    "reset": {
        "en": ("Reset your Vyntro password", "Tap the button to choose a new password. If you didn't ask for this, ignore this email.", "Choose a new password"),
        "ru": ("Сброс пароля Vyntro", "Нажмите кнопку, чтобы выбрать новый пароль. Если вы этого не запрашивали, просто проигнорируйте письмо.", "Выбрать новый пароль"),
        "az": ("Vyntro parolunu sıfırlayın", "Yeni parol seçmək üçün düyməyə toxunun. Bunu siz istəməmisinizsə, bu e-poçtu nəzərə almayın.", "Yeni parol seç"),
        "tr": ("Vyntro şifreni sıfırla", "Yeni bir şifre seçmek için düğmeye dokun. Bunu sen istemediysen bu e-postayı yok say.", "Yeni şifre seç"),
    },
}
_FOOTER = {
    "en": "The link works for {hours} hours.",
    "ru": "Ссылка действует {hours} ч.",
    "az": "Keçid {hours} saat etibarlıdır.",
    "tr": "Bağlantı {hours} saat geçerlidir.",
}


def norm_lang(lang: str | None) -> str:
    return lang if lang in LANGS else "en"


def send_link_email(to: str, kind: str, link: str, lang: str | None, hours: int) -> None:
    lang = norm_lang(lang)
    subject, body, button = _TEXT[kind][lang]
    footer = _FOOTER[lang].format(hours=hours)
    s = get_settings()
    if not s.smtp_configured:
        # Development: no SMTP server, so the link goes to the log instead.
        log.warning("SMTP is not configured. %s link for %s: %s", kind, to, link)
        return
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = s.smtp_from
    msg["To"] = to
    msg.set_content(f"{body}\n\n{link}\n\n{footer}")
    msg.add_alternative(
        f"""<!doctype html><html><body style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#050807;color:#e8efe9;padding:32px">
<div style="max-width:480px;margin:auto"><h2 style="margin:0 0 16px">{html.escape(subject)}</h2>
<p style="line-height:1.5">{html.escape(body)}</p>
<p><a href="{html.escape(link)}" style="display:inline-block;background:#3ddc84;color:#050807;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:600">{html.escape(button)}</a></p>
<p style="color:#8a958d;font-size:13px">{html.escape(footer)}</p></div></body></html>""",
        subtype="html",
    )
    try:
        with smtplib.SMTP(s.smtp_host, s.smtp_port, timeout=15) as smtp:
            if s.smtp_starttls:
                smtp.starttls()
            if s.smtp_user:
                smtp.login(s.smtp_user, s.smtp_password)
            smtp.send_message(msg)
    except (smtplib.SMTPException, OSError):
        log.exception("Sending %s email failed", kind)
