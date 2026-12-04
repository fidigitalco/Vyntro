"""Small HTML pages opened from email links (verify email, reset password)."""

import html

from fastapi.responses import HTMLResponse

from .emailer import norm_lang

_T = {
    "verified": {
        "en": ("Email confirmed", "Your email is confirmed. Go back to Vyntro and sign in."),
        "ru": ("Email подтверждён", "Ваш email подтверждён. Вернитесь в Vyntro и войдите."),
        "az": ("E-poçt təsdiqləndi", "E-poçtunuz təsdiqləndi. Vyntro-ya qayıdın və daxil olun."),
        "tr": ("E-posta doğrulandı", "E-postan doğrulandı. Vyntro'ya dön ve giriş yap."),
    },
    "invalid": {
        "en": ("Link expired", "This link is no longer valid. Request a new one in the app."),
        "ru": ("Ссылка устарела", "Эта ссылка больше не действует. Запросите новую в приложении."),
        "az": ("Keçidin vaxtı bitib", "Bu keçid artıq etibarlı deyil. Tətbiqdə yenisini istəyin."),
        "tr": ("Bağlantının süresi doldu", "Bu bağlantı artık geçerli değil. Uygulamadan yenisini iste."),
    },
    "reset_form": {
        "en": ("Choose a new password", "At least 8 characters.", "New password", "Save password"),
        "ru": ("Новый пароль", "Не менее 8 символов.", "Новый пароль", "Сохранить пароль"),
        "az": ("Yeni parol seçin", "Ən azı 8 simvol.", "Yeni parol", "Parolu saxla"),
        "tr": ("Yeni şifre seç", "En az 8 karakter.", "Yeni şifre", "Şifreyi kaydet"),
    },
    "reset_done": {
        "en": ("Password changed", "Your password is changed. Go back to Vyntro and sign in with it."),
        "ru": ("Пароль изменён", "Пароль изменён. Вернитесь в Vyntro и войдите с новым паролем."),
        "az": ("Parol dəyişdirildi", "Parolunuz dəyişdirildi. Vyntro-ya qayıdın və yeni parolla daxil olun."),
        "tr": ("Şifre değiştirildi", "Şifren değiştirildi. Vyntro'ya dön ve yeni şifrenle giriş yap."),
    },
    "too_short": {
        "en": "The password must have at least 8 characters.",
        "ru": "Пароль должен содержать не менее 8 символов.",
        "az": "Parol ən azı 8 simvoldan ibarət olmalıdır.",
        "tr": "Şifre en az 8 karakter olmalı.",
    },
    "error": {
        "en": ("Something went wrong", "Sign-in could not be completed. Go back to Vyntro and try again."),
        "ru": ("Что-то пошло не так", "Не удалось завершить вход. Вернитесь в Vyntro и попробуйте ещё раз."),
        "az": ("Xəta baş verdi", "Daxil olmaq tamamlanmadı. Vyntro-ya qayıdın və yenidən cəhd edin."),
        "tr": ("Bir şeyler ters gitti", "Giriş tamamlanamadı. Vyntro'ya dön ve tekrar dene."),
    },
}

_STYLE = (
    "body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#050807;color:#e8efe9;"
    "display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0;padding:24px}"
    "main{max-width:420px;width:100%}h1{font-size:24px}p{line-height:1.5;color:#b9c4bc}"
    "input{width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid #2a332d;"
    "background:#0e1411;color:#e8efe9;font-size:16px;margin:8px 0 16px}"
    "button{width:100%;padding:12px;border:0;border-radius:10px;background:#3ddc84;color:#050807;font-weight:600;font-size:16px}"
    ".err{color:#ff7a7a}"
)


def _page(title: str, body: str, status: int = 200) -> HTMLResponse:
    return HTMLResponse(
        f'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<meta name="robots" content="noindex"><title>{html.escape(title)}</title><style>{_STYLE}</style></head>'
        f"<body><main>{body}</main></body></html>",
        status_code=status,
        headers={"Cache-Control": "no-store", "Referrer-Policy": "no-referrer"},
    )


def message_page(kind: str, lang: str | None, status: int = 200) -> HTMLResponse:
    title, text = _T[kind][norm_lang(lang)]
    return _page(title, f"<h1>{html.escape(title)}</h1><p>{html.escape(text)}</p>", status)


def reset_form_page(token: str, lang: str | None, error: bool = False) -> HTMLResponse:
    lang = norm_lang(lang)
    title, hint, label, button = _T["reset_form"][lang]
    err = f'<p class="err">{html.escape(_T["too_short"][lang])}</p>' if error else ""
    return _page(
        title,
        f"<h1>{html.escape(title)}</h1><p>{html.escape(hint)}</p>{err}"
        f'<form method="post"><input type="hidden" name="token" value="{html.escape(token)}">'
        f'<input type="hidden" name="lang" value="{lang}">'
        f'<label>{html.escape(label)}<input type="password" name="password" minlength="8" maxlength="256" '
        f'autocomplete="new-password" required autofocus></label><button type="submit">{html.escape(button)}</button></form>',
        400 if error else 200,
    )
