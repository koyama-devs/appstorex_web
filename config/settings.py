# settings.py

import os
from pathlib import Path
from django.utils.translation import gettext_lazy as _
from dotenv import load_dotenv

load_dotenv()  # Load environment variables from .env file

# =======================================
# 🔐 ENVIRONMENT CONFIGURATION
# =======================================

SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
DEBUG = os.environ["DEBUG"].lower() == "true"
ALLOWED_HOSTS = os.environ["ALLOWED_HOSTS"].split(",")

# =======================================
# 📁 PROJECT STRUCTURE
# =======================================

BASE_DIR = Path(__file__).resolve().parent.parent

# =======================================
# 🔧 APPLICATIONS AND MIDDLEWARE
# =======================================

INSTALLED_APPS = [
    # Django built-in apps
    "django.contrib.admin",
    "django.contrib.admindocs",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.sites",
    "django.contrib.messages",
    "django.contrib.staticfiles",

    # Third-party apps
    "captcha",
    "django_comments",

    # Local apps
    "appstorex",
]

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

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"

# =======================================
# 🧩 TEMPLATE CONFIGURATION
# =======================================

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

# =======================================
# 🗃️ DATABASE CONFIGURATION
# =======================================

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "appstorex.db",
    }
}

# =======================================
# 🌍 INTERNATIONALIZATION
# =======================================

LANGUAGE_CODE = os.environ["LANGUAGE_CODE"]
TIME_ZONE = os.environ["TIME_ZONE"]

USE_I18N = True
USE_L10N = True
USE_TZ = True

LANGUAGES = [
    ('ja', 'Japanese'),
    ('en', 'English'),
    ('vi', 'Vietnamese'),
]

LANGUAGE_COOKIE_NAME = "django_language"
LOCALE_PATHS = [os.path.join(BASE_DIR, "locale")]

# =======================================
# 🖼️ STATIC AND MEDIA FILES
# =======================================

STATIC_URL = "/static/"
STATIC_ROOT = os.path.join(BASE_DIR, "staticfiles")
STATICFILES_DIRS = [os.path.join(BASE_DIR, "static")]

MEDIA_URL = "/site_media/"
MEDIA_ROOT = os.path.join(BASE_DIR, "site_media")

# =======================================
# ✉️ EMAIL SETTINGS
# =======================================

EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
EMAIL_HOST = "smtp.gmail.com"
EMAIL_HOST_USER = os.environ["EMAIL_USER"]
EMAIL_HOST_PASSWORD = os.environ["EMAIL_PASS"]
EMAIL_PORT = 587
EMAIL_USE_TLS = True
DEFAULT_FROM_EMAIL = f"AppStoreX <{EMAIL_HOST_USER}>"

# =======================================
# 🛡️ SECURITY SETTINGS
# =======================================

CSRF_COOKIE_HTTPONLY = True
CSRF_USE_SESSIONS = False
SESSION_COOKIE_SAMESITE = "Lax"

# =======================================
# 👥 ADMIN & SITE CONFIGURATION
# =======================================

ADMIN_EMAIL = os.environ["ADMIN_EMAIL"]
ADMINS = [("heo con", ADMIN_EMAIL)]
MANAGERS = ADMINS

LOGIN_URL = "/login/"
SITE_ID = 1
SITE_HOST = os.environ["SITE_HOST"]

# =======================================
# 📝 LOGGING CONFIGURATION
# =======================================

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "filters": {
        "require_debug_false": {
            "()": "django.utils.log.RequireDebugFalse",
        },
    },
    "handlers": {
        "mail_admins": {
            "level": "ERROR",
            "filters": ["require_debug_false"],
            "class": "django.utils.log.AdminEmailHandler",
        },
    },
    "loggers": {
        "django.request": {
            "handlers": ["mail_admins"],
            "level": "ERROR",
            "propagate": True,
        },
    },
}

# =======================================
# ⚙️ MISCELLANEOUS
# =======================================

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
