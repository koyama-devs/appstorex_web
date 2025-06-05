from django.contrib import admin

from appstorex.models import (OS, App, AppScreenImage, CategoryApp, CategoryComic,
                           CategoryEbook, Comic, ComicScreenImage, Comment,
                           CommentComic, CommentEbook, Ebook, EbookScreenImage,
                           FeedbackApp, FeedbackComic, FeedbackCommon,
                           FeedbackEbook, OSVersion, TagApp, TagComic,
                           TagEbook, UserLike, UserLikeComic, UserLikeEbook,
                           UserPoint, UserRating, UserRatingComic,
                           UserRatingEbook)

admin.site.register(App, App.AppAdmin)
admin.site.register(TagApp)
admin.site.register(CategoryApp)
admin.site.register(OS)
admin.site.register(OSVersion)
admin.site.register(UserRating)
admin.site.register(Comment)
admin.site.register(FeedbackApp)
admin.site.register(FeedbackCommon)
admin.site.register(UserLike)
admin.site.register(AppScreenImage)

admin.site.register(Ebook, Ebook.EbookAdmin)
admin.site.register(TagEbook)
admin.site.register(CategoryEbook)
admin.site.register(UserRatingEbook)
admin.site.register(CommentEbook)
admin.site.register(FeedbackEbook)
admin.site.register(UserLikeEbook)
admin.site.register(EbookScreenImage)

admin.site.register(Comic, Comic.ComicAdmin)
admin.site.register(TagComic)
admin.site.register(CategoryComic)
admin.site.register(UserRatingComic)
admin.site.register(CommentComic)
admin.site.register(FeedbackComic)
admin.site.register(UserLikeComic)
admin.site.register(ComicScreenImage)

admin.site.register(UserPoint)
