import os

from django.conf import settings
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.generic import TemplateView
from django.views.static import serve

from appstorex.feeds import (HotApps, HotComics, HotEbooks, MostDownloadApps,
                          MostDownloadComics, MostDownloadEbooks, NewApps,
                          NewComics, NewEbooks)
from appstorex.views import *

site_media = os.path.join(os.path.dirname(__file__), "site_media")

urlpatterns = [
    # Browsing
    path(
        "get_apps_by_category/<int:id>/",
        get_apps_by_category,
        name="get_apps_by_category",
    ),
    path(
        "get_ebooks_by_category/<int:id>/",
        get_ebooks_by_category,
        name="get_ebooks_by_category",
    ),
    path(
        "get_comics_by_category/<int:id>/",
        get_comics_by_category,
        name="get_comics_by_category",
    ),
    path(
        "get_categories_by_os/<str:os>/",
        get_categories_by_os,
        name="get_categories_by_os",
    ),
    path("get_apps_by_os/<str:os>/", get_apps_by_os, name="get_apps_by_os"),
    re_path(
        r"^get_page_by_os/(?P<osName>[\w\s]+)/$", get_page_by_os, name="get_page_by_os"
    ),
    path(
        "get_rating_store_by_user/",
        get_rating_store_by_user,
        name="get_rating_store_by_user",
    ),
    path(
        "get_favorite_store_by_user/",
        get_favorite_store_by_user,
        name="get_favorite_store_by_user",
    ),
    path("get_menu/", get_menu, name="get_menu"),
    path("search/", search_page, name="search_page"),
    path("get_user_like_app/", get_user_like_app, name="get_user_like_app"),
    path("get_user_like_ebook/", get_user_like_ebook, name="get_user_like_ebook"),
    path("get_user_like_comic/", get_user_like_comic, name="get_user_like_comic"),
    path("get_user_point/", get_user_point, name="get_user_point"),
    path("", home, name="home"),
    path("apps/", app_page, name="app_page"),
    path("get_ebook_page/", get_ebook_page, name="get_ebook_page"),
    path("get_comic_page/", get_comic_page, name="get_comic_page"),
    path("get_app_save_form/", get_app_save_form, name="get_app_save_form"),
    path("get_ebook_save_form/", get_ebook_save_form, name="get_ebook_save_form"),
    path("get_comic_save_form/", get_comic_save_form, name="get_comic_save_form"),
    path("tag_ebook/<str:tag_name>/", tag_ebook_page, name="tag_ebook_page"),
    path("tag_app/<str:tag_name>/", tag_app_page, name="tag_app_page"),
    path("tag_comic/<str:tag_name>/", tag_comic_page, name="tag_comic_page"),
    path("tag_app_cloud_page/", tag_app_cloud_page, name="tag_app_cloud_page"),
    path("tag_ebook_cloud_page/", tag_ebook_cloud_page, name="tag_ebook_cloud_page"),
    path("tag_comic_cloud_page/", tag_comic_cloud_page, name="tag_comic_cloud_page"),
    path("detail_app/", detail_app_page, name="detail_app_page"),
    path("detail_ebook/", detail_ebook_page, name="detail_ebook_page"),
    path("detail_comic/", detail_comic_page, name="detail_comic_page"),
    path("rating_app/", rating_app, name="rating_app"),
    path("rating_ebook/", rating_ebook, name="rating_ebook"),
    path("rating_comic/", rating_comic, name="rating_comic"),
    path(
        "update_like_count_app/<int:app_id>/",
        update_like_count_app,
        name="update_like_count_app",
    ),
    path(
        "update_like_count_ebook/<int:ebook_id>/",
        update_like_count_ebook,
        name="update_like_count_ebook",
    ),
    path(
        "update_like_count_comic/<int:comic_id>/",
        update_like_count_comic,
        name="update_like_count_comic",
    ),
    # Session Management
    path("login/", loginForm, name="login"),  # Custom login view
    path("logout/", logout_page, name="logout"),
    path("loginForm/", loginForm),
    path("welcomeUser/", welcomeUser),
    re_path(r"^site_media/(?P<path>.*)$", serve, {"document_root": site_media}),
    path("register/", register_page),
    path(
        "register/success/",
        TemplateView.as_view(template_name="registration/register_success.html"),
        name="register_success",
    ),
    # Account Management
    path("account/", account_page, name="account_page"),
    path(
        "account/update_success/",
        TemplateView.as_view(template_name="registration/account_update_success.html"),
        name="account_update_success",
    ),
    path("account/", include("django.contrib.auth.urls")),
    path("submit/", submit_page, name="submit_page"),
    path("save_app/", app_save_page, name="app_save_page"),
    path("save_ebook/", ebook_save_page, name="ebook_save_page"),
    path("save_comic/", comic_save_page, name="comic_save_page"),
    # Admin
    path("admin/doc/", include("django.contrib.admindocs.urls")),
    path("admin/", admin.site.urls),
    # Ajax
    path("ajax/tag/autocomplete/", ajax_tag_autocomplete),
    # Comments & Feedback
    path("comments_app/add/", addCommentApp),
    path("comments_ebook/add/", addCommentEbook),
    path("comments_comic/add/", addCommentComic),
    path("feedback_app/add/", addFeedbackApp),
    path("feedback_ebook/add/", addFeedbackEbook),
    path("feedback_comic/add/", addFeedbackComic),
    path("addFeedbackCommon/", addFeedbackCommon),
    path("send_email_to_add_point/", send_email_to_add_point),
    # Feeds
    path("feeds/new_apps/", NewApps()),
    path("feeds/hot_apps/", HotApps()),
    path("feeds/most_download_apps/", MostDownloadApps()),
    path("feeds/new_ebooks/", NewEbooks()),
    path("feeds/hot_ebooks/", HotEbooks()),
    path("feeds/most_download_ebooks/", MostDownloadEbooks()),
    path("feeds/new_comics/", NewComics()),
    path("feeds/hot_comics/", HotComics()),
    path("feeds/most_download_comics/", MostDownloadComics()),
    # i18n
    path("i18n/", include("django.conf.urls.i18n")),
    # Captcha
    path("captcha/", include("captcha.urls")),
    # Download count
    path("increase_download_count_app/<int:id>/", increase_download_count_app),
    path("increase_download_count_ebook/<int:id>/", increase_download_count_ebook),
    path("increase_download_count_comic/<int:id>/", increase_download_count_comic),
    path(
        "check_to_download_app/<int:id>/",
        check_to_download_app,
        name="check_to_download_app",
    ),
    path(
        "check_to_download_ebook/<int:id>/",
        check_to_download_ebook,
        name="check_to_download_ebook",
    ),
    path(
        "check_to_download_comic/<int:id>/",
        check_to_download_comic,
        name="check_to_download_comic",
    ),
    path('get_logout_after_message/', get_logout_after_message, name='get_logout_after_message'),
]
