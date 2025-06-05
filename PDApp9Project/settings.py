import os
from pathlib import Path

from django.utils.translation import gettext_lazy as _

BASE_DIR = Path(__file__).resolve().parent.parent

DEBUG = True

ADMINS = [
    ("heo con", "hihig9@gmail.com"),
]

MANAGERS = ADMINS

ALLOWED_HOSTS = []

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "pdapp9.db",
    }
}

TIME_ZONE = "Asia/Ho_Chi_Minh"
LANGUAGE_CODE = "vi"

LANGUAGES = [
    ("vi", _("Vietnamese")),
]

LANGUAGE_COOKIE_NAME = "django_language"
LOCALE_PATHS = [os.path.join(BASE_DIR, "locale")]

USE_I18N = True
USE_L10N = True
USE_TZ = True

MEDIA_ROOT = os.path.join(BASE_DIR, "site_media")
MEDIA_URL = "/site_media/"

STATIC_URL = "/static/"
STATIC_ROOT = os.path.join(BASE_DIR, "staticfiles")
STATICFILES_DIRS = [
    os.path.join(BASE_DIR, "static"),
]

SECRET_KEY = os.environ.get(
    "DJANGO_SECRET_KEY", "eyaqvd$==rl@q*c!xk(35ec)g84)$spgj5x4&ej&b%@t8w#iny"
)

MIDDLEWARE = [
    "django.middleware.cache.UpdateCacheMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.locale.LocaleMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.cache.FetchFromCacheMiddleware",
]

ROOT_URLCONF = "PDApp9Project.urls"
WSGI_APPLICATION = "PDApp9Project.wsgi.application"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [os.path.join(BASE_DIR, "templates")],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.template.context_processors.i18n",
                "django.template.context_processors.media",
                "django.template.context_processors.static",
                "django.template.context_processors.tz",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.admindocs",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.sites",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "captcha",
    "PDApp9",
    "django_comments",
]

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "filters": {
        "require_debug_false": {
            "()": "django.utils.log.RequireDebugFalse",
        }
    },
    "handlers": {
        "mail_admins": {
            "level": "ERROR",
            "filters": ["require_debug_false"],
            "class": "django.utils.log.AdminEmailHandler",
        }
    },
    "loggers": {
        "django.request": {
            "handlers": ["mail_admins"],
            "level": "ERROR",
            "propagate": True,
        },
    },
}

import ssl
import certifi

# ssl_context = ssl.create_default_context(cafile=certifi.where())
# EMAIL_USE_TLS = True
# EMAIL_SSL_CONTEXT = ssl_context  # Django 4.2+ hỗ trợ


EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
EMAIL_HOST = "smtp.gmail.com"
EMAIL_HOST_USER = os.environ.get("EMAIL_USER", "appstorex.contact@gmail.com")
EMAIL_HOST_PASSWORD = os.environ.get("EMAIL_PASS", "dsga pfiw joqz ezrf")
EMAIL_PORT = 587
# EMAIL_USE_SSL = True
EMAIL_USE_TLS = True
DEFAULT_FROM_EMAIL = "AppStoreX <appstorex.contact@gmail.com>"
ADMIN_EMAIL = "appstorex.contact@gmail.com"

LOGIN_URL = "/login/"
SITE_HOST = "127.0.0.1:8000"
SITE_ID = 1

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# CSRF and Session Settings
CSRF_COOKIE_HTTPONLY = True  # tốt cho bảo mật
CSRF_USE_SESSIONS = False    # hoặc True nếu bạn không dùng cookie
SESSION_COOKIE_SAMESITE = 'Lax'  # hoặc 'None' nếu cần login qua subdomain
