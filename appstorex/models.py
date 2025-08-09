from datetime import datetime, timedelta

from django.contrib import admin
from django.contrib.auth.models import User
from django.core.mail import send_mail, BadHeaderError
from django.db import models
from django.shortcuts import get_object_or_404
from django.template.loader import get_template
from smtplib import SMTPException

from config import settings as PDsettings
from django.utils import translation
from django.utils.translation import gettext_lazy as _

class Tag(models.Model):
    CATEGORY_CHOICES = [
        ('app', _('App')),
        ('ebook', _('Ebook')),
        ('comic', _('Comic')),
    ]
    slug = models.SlugField()
    category = models.CharField(max_length=10, choices=CATEGORY_CHOICES)
    
    class Meta:
        unique_together = ('slug', 'category')
    
    def get_translated_name(self):
        lang = translation.get_language()
        translation_obj = self.translations.filter(language_code=lang).first()
        if translation_obj:
            return translation_obj.name
        return self.slug

class TagTranslation(models.Model): 
    tag = models.ForeignKey(Tag, related_name='translations', on_delete=models.CASCADE)
    language_code = models.CharField(max_length=10)
    name = models.CharField(max_length=100)
    
    class Meta:
        unique_together = ('tag', 'language_code')
        
    def __str__(self):
        return f"{self.name} ({self.language_code})"

class UserPoint(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    point = models.IntegerField(default=10)
    free_download_times = models.IntegerField(default=2)


class OS(models.Model):
    name = models.CharField(max_length=64)

    def __str__(self):
        return self.name

    def choice(self):
        os_list = OS.objects.all()
        choice = ((os.id, os.name) for os in os_list)
        return choice


class OSVersion(models.Model):
    version = models.CharField(max_length=64)
    os = models.ForeignKey(OS, on_delete=models.CASCADE)

    def __str__(self):
        return self.os.name + " " + self.version

    def getChoiceOSVersion(self):
        version_list = OSVersion.objects.all()
        choice = ((v.id, v) for v in version_list)
        return choice


class CategoryApp(models.Model):
    name = models.CharField(max_length=200)
    os = models.ForeignKey(OS, on_delete=models.CASCADE)

    def __str__(self):
        return self.name + " " + self.os.name

    def choice(self):
        category_list = CategoryApp.objects.all()
        choice = ((cat.id, cat) for cat in category_list)
        return choice

    def count_new_app_of_category(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        new_app_list = App.objects.filter(
            isActive=True, category=self, date__gt=threeDayBefore
        )
        return new_app_list.count()

    def get_new_app_list(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        category = get_object_or_404(CategoryApp, id=self.id)
        new_apps = App.objects.filter(
            isActive=True, category=category, date__gt=threeDayBefore
        ).order_by("-date")
        return new_apps

    def get_hot_app_list(self):
        category = get_object_or_404(CategoryApp, id=self.id)
        hot_apps = App.objects.filter(
            rating_avgScore__gt=3.8, category=category
        ).order_by("-rating_avgScore")
        return hot_apps

    def get_most_downloaded_app_list(self):
        category = get_object_or_404(CategoryApp, id=self.id)
        max_download_apps = App.objects.filter(
            downloadnum__gt=0, category=category
        ).order_by("-downloadnum")[:24]
        return max_download_apps

    def get_all_app_list(self):
        category = get_object_or_404(CategoryApp, id=self.id)
        all_apps = App.objects.filter(isActive=True, category=category).order_by(
            "-date"
        )
        return all_apps


# class TagApp(models.Model):
#     name = models.CharField(max_length=64, unique=True)

#     def __str__(self):
#         return self.name
# class TagApp(models.Model):
#     slug = models.SlugField(unique=True)

# class TagAppTranslation(models.Model):
#     tag = models.ForeignKey(TagApp, related_name='translations', on_delete=models.CASCADE)
#     language_code = models.CharField(max_length=10)
#     name = models.CharField(max_length=100)

    # class Meta:
    #     unique_together = ('tag', 'language_code')

    # def __str__(self):
    #     return f"{self.name} ({self.language_code})"


class AppScreenImage(models.Model):
    image = models.ImageField(
        upload_to="upload_images/", default="images/no-img-app.jpg"
    )

    def __str__(self):
        return self.image.name
class App(models.Model):
    name = models.CharField(max_length=200)
    post_by = models.ForeignKey(User, on_delete=models.CASCADE)
    link = models.URLField()
    image = models.ImageField(
        upload_to="upload_images/", default="images/no-img-app.jpg"
    )
    screen_images = models.ManyToManyField(AppScreenImage, blank=True)
    os = models.ManyToManyField(OS)
    osVersion = models.ManyToManyField(OSVersion, blank=True)
    category = models.ForeignKey(CategoryApp, on_delete=models.CASCADE)
    tags = models.ManyToManyField(Tag)
    date = models.DateTimeField(auto_now_add=True)
    publish_date = models.DateField(auto_now_add=False, blank=True, null=True)
    downloadnum = models.IntegerField(default=0)
    newest_version = models.CharField(max_length=50)
    description = models.TextField(blank=True, null=True, default="")
    new_function = models.TextField(blank=True, null=True, default="")
    capicity = models.CharField(max_length=50)
    isActive = models.BooleanField()
    point = models.IntegerField(default=0)
    rating_count = models.IntegerField(default=0)
    rating_avgScore = models.FloatField(default=0.0)
    view_count = models.IntegerField(default=0)
    like_count = models.IntegerField(default=0)

    def __str__(self):
        return self.name

    def get_absolute_url(self):
        return (
            "http://127.0.0.1:8000/detail_app/?app_id=" + str(self.id) + "&m_id=m-apps"
        )

    def get_new_app_list(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        new_apps = App.objects.filter(isActive=True, date__gt=threeDayBefore).order_by(
            "-date"
        )
        return new_apps

    def get_hot_app_list(self):
        hot_apps = App.objects.filter(rating_avgScore__gt=3.8).order_by(
            "-rating_avgScore"
        )
        return hot_apps

    def get_most_downloaded_app_list(self):
        max_download_apps = App.objects.filter(downloadnum__gt=0).order_by(
            "-downloadnum"
        )[:24]
        return max_download_apps

    def get_all_app_list_by_os(self, osName):
        os = OS.objects.get(name=osName)
        all_apps = App.objects.filter(isActive=True, os=os).order_by("-date")
        return all_apps

    def get_new_app_list_by_os(self, osName):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        os = OS.objects.get(name=osName)
        new_apps = App.objects.filter(
            isActive=True, os=os, date__gt=threeDayBefore
        ).order_by("-date")
        return new_apps

    def get_hot_app_list_by_os(self, osName):
        os = OS.objects.get(name=osName)
        hot_apps = App.objects.filter(os=os, rating_avgScore__gt=3.8).order_by(
            "-rating_avgScore"
        )
        return hot_apps

    def get_most_downloaded_app_list_by_os(self, osName):
        os = OS.objects.get(name=osName)
        max_download_apps = App.objects.filter(os=os, downloadnum__gt=0).order_by(
            "-downloadnum"
        )[:24]
        return max_download_apps

    def get_comment_count(self):
        comment_list = Comment.objects.filter(app=self)
        return comment_list.count()

    class AppAdmin(admin.ModelAdmin):
        list_filter = ("name",)
        list_display = ("id", "name", "link", "image", "category")
        search_fields = ("name",)
        ordering = ("name",)

        def save_model(self, request, obj, form, change):
            try:
                oldApp = App.objects.get(id=obj.id)
                if oldApp.isActive != obj.isActive:
                    user_point = UserPoint.objects.get(user=obj.post_by)
                    if obj.isActive:
                        user_point.free_download_times = (
                            user_point.free_download_times + 1
                        )
                    else:
                        user_point.free_download_times = (
                            user_point.free_download_times - 1
                        )
                    user_point.save()
            except:
                try:
                    user_point = UserPoint.objects.get(user=obj.post_by)
                except:
                    user_point = UserPoint.objects.create(user=obj.post_by)
                if obj.isActive:
                    user_point.free_download_times = user_point.free_download_times + 1
                user_point.save()

            admin.ModelAdmin.save_model(self, request, obj, form, change)


class UserRating(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    app = models.ForeignKey(App, on_delete=models.CASCADE)
    rating_time = models.IntegerField(default=0)
    rating_score = models.FloatField(default=0.0)


class UserLike(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    app = models.ForeignKey(App, on_delete=models.CASCADE)
    like = models.BooleanField(default=False)


class Comment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    app = models.ForeignKey(App, on_delete=models.CASCADE)
    comment = models.TextField()
    date = models.DateTimeField(auto_now_add=True)
    user_rating = models.ForeignKey(UserRating, on_delete=models.CASCADE)
    isApproved = models.BooleanField()


class FeedbackApp(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    app = models.ForeignKey(App, on_delete=models.CASCADE)
    name = models.CharField(max_length=64)
    email = models.EmailField(max_length=64)
    content = models.TextField()
    isProccessed = models.BooleanField()

    def send(self):
        subject = "Thắc mắc - phản hồi ứng dụng"
        template = get_template("common/feedback/feedback_email_app.txt")
        context = {
            "name": self.name,
            "app": self.app,
            "email": self.email,
            "content": self.content,
            "sender": self.user.username,
        }
        message = template.render(context)
        send_mail(
            subject, message, PDsettings.DEFAULT_FROM_EMAIL, [PDsettings.ADMIN_EMAIL]
        )


# class FeedbackCommon(models.Model):
#     user = models.ForeignKey(User, on_delete=models.CASCADE)
#     name = models.CharField(max_length=64)
#     email = models.EmailField(max_length=64)
#     content = models.TextField()
#     isProccessed = models.BooleanField()

#     def send(self):
#         subject = "Thắc mắc - phản hồi chung"
#         template = get_template("common/feedback/feedback_email_common.txt")
#         context = {
#             "name": self.name,
#             "email": self.email,
#             "content": self.content,
#             "sender": self.user.username,
#         }
#         message = template.render(context)
#         try:
#             send_mail(
#                 subject,
#                 message,
#                 PDsettings.DEFAULT_FROM_EMAIL,
#                 [PDsettings.ADMIN_EMAIL],
#                 fail_silently=False,  # QUAN TRỌNG để nhận lỗi
#             )
#         except BadHeaderError:
#             print("⚠️ Header lỗi!")
#         except SMTPException as e:
#             print("⚠️ SMTP lỗi:", str(e))
#         except Exception as e:
#             print("⚠️ Lỗi khác:", str(e))
class FeedbackCommon(models.Model):
    user = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)
    name = models.CharField(max_length=64)
    email = models.EmailField(max_length=64)
    content = models.TextField()
    isProccessed = models.BooleanField(default=False)

    def send(self):
        subject = "Thắc mắc - phản hồi chung"
        template = get_template("common/feedback/feedback_email_common.txt")
        context = {
            "name": self.name,
            "email": self.email,
            "content": self.content,
            "sender": self.user.username if self.user else "Khách",
        }
        message = template.render(context)
        try:
            send_mail(
                subject,
                message,
                PDsettings.DEFAULT_FROM_EMAIL,
                [PDsettings.ADMIN_EMAIL],
                fail_silently=False,  # QUAN TRỌNG để nhận lỗi
            )
        except BadHeaderError:
            print("⚠️ Header lỗi!")
        except SMTPException as e:
            print("⚠️ SMTP lỗi:", str(e))
        except Exception as e:
            print("⚠️ Lỗi khác:", str(e))

class CategoryEbook(models.Model):
    name = models.CharField(max_length=200)

    def __str__(self):
        return self.name

    def choice(self):
        category_list = CategoryEbook.objects.all()
        choice = ((cat.id, cat) for cat in category_list)
        return choice

    def count_new_ebook_of_category(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        new_ebook_list = Ebook.objects.filter(
            isActive=True, category=self, date__gt=threeDayBefore
        )
        return new_ebook_list.count()

    def get_new_ebook_list(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        category = get_object_or_404(CategoryEbook, id=self.id)
        new_ebooks = Ebook.objects.filter(
            isActive=True, category=category, date__gt=threeDayBefore
        ).order_by("-date")
        return new_ebooks

    def get_hot_ebook_list(self):
        category = get_object_or_404(CategoryEbook, id=self.id)
        hot_ebooks = Ebook.objects.filter(
            rating_avgScore__gt=3.8, category=category
        ).order_by("-rating_avgScore")
        return hot_ebooks

    def get_most_downloaded_ebook_list(self):
        category = get_object_or_404(CategoryEbook, id=self.id)
        max_download_ebooks = Ebook.objects.filter(
            downloadnum__gt=0, category=category
        ).order_by("-downloadnum")[:24]
        return max_download_ebooks

    def get_all_ebook_list(self):
        category = get_object_or_404(CategoryEbook, id=self.id)
        all_ebooks = Ebook.objects.filter(isActive=True, category=category).order_by(
            "-date"
        )
        return all_ebooks


# class TagEbook(models.Model):
#     name = models.CharField(max_length=64, unique=True)

#     def __str__(self):
#         return self.name
# class TagEbook(models.Model):
#     slug = models.SlugField(unique=True)
    
# class TagEbookTranslation(models.Model):
#     tag = models.ForeignKey(TagEbook, related_name='translations', on_delete=models.CASCADE)
#     language_code = models.CharField(max_length=10)
# #     name = models.CharField(max_length=100)

#     class Meta:
#         unique_together = ('tag', 'language_code')

#     def __str__(self):
#         return f"{self.name} ({self.language_code})"

class EbookScreenImage(models.Model):
    image = models.ImageField(
        upload_to="upload_images/", default="images/no-img-app.jpg"
    )

    def __str__(self):
        return self.image.name


class Ebook(models.Model):
    name = models.CharField(max_length=200)
    post_by = models.ForeignKey(User, on_delete=models.CASCADE)
    author = models.CharField(max_length=200)
    link = models.URLField()
    image = models.ImageField(
        upload_to="upload_images/", default="images/no-img-ebook.jpg"
    )
    screen_images = models.ManyToManyField(EbookScreenImage, blank=True)
    category = models.ForeignKey(CategoryEbook, on_delete=models.CASCADE)
    tags = models.ManyToManyField(Tag)
    date = models.DateTimeField(auto_now_add=True)
    publish_date = models.DateField(auto_now_add=False, blank=True, null=True)
    downloadnum = models.IntegerField(default=0)
    newest_episode = models.CharField(max_length=50)
    description = models.TextField(blank=True, null=True, default="")
    capicity = models.CharField(max_length=50)
    isActive = models.BooleanField()
    point = models.IntegerField(default=0)
    rating_count = models.IntegerField(default=0)
    rating_avgScore = models.FloatField(default=0.0)
    view_count = models.IntegerField(default=0)
    like_count = models.IntegerField(default=0)


    def __str__(self):
        return self.name

    def get_absolute_url(self):
        return (
            "http://127.0.0.1/detail_ebook/?ebook_id=" + str(self.id) + "&m_id=m-ebook"
        )

    def get_new_ebook_list(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        new_ebooks = Ebook.objects.filter(
            isActive=True, date__gt=threeDayBefore
        ).order_by("-date")
        return new_ebooks

    def get_hot_ebook_list(self):
        hot_ebooks = Ebook.objects.filter(rating_avgScore__gt=3.8).order_by(
            "-rating_avgScore"
        )
        return hot_ebooks

    def get_most_downloaded_ebook_list(self):
        max_download_ebooks = Ebook.objects.filter(downloadnum__gt=0).order_by(
            "-downloadnum"
        )[:24]
        return max_download_ebooks

    def get_all_ebook_list(self):
        all_ebooks = Ebook.objects.filter(isActive=True).order_by("-date")
        return all_ebooks

    def get_comment_count(self):
        comment_list = CommentEbook.objects.filter(ebook=self)
        return comment_list.count()

    class EbookAdmin(admin.ModelAdmin):
        list_filter = ("name",)
        list_display = ("id", "name", "link", "image", "category")
        search_fields = ("name",)
        ordering = ("name",)

        def save_model(self, request, obj, form, change):
            try:
                oldEbook = Ebook.objects.get(id=obj.id)
                if oldEbook.isActive != obj.isActive:
                    user_point = UserPoint.objects.get(user=obj.post_by)
                    if obj.isActive:
                        user_point.free_download_times = (
                            user_point.free_download_times + 1
                        )
                    else:
                        user_point.free_download_times = (
                            user_point.free_download_times - 1
                        )
                    user_point.save()
            except:
                try:
                    user_point = UserPoint.objects.get(user=obj.post_by)
                except:
                    user_point = UserPoint.objects.create(user=obj.post_by)
                if obj.isActive:
                    user_point.free_download_times = user_point.free_download_times + 1
                user_point.save()

            admin.ModelAdmin.save_model(self, request, obj, form, change)


class UserRatingEbook(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    ebook = models.ForeignKey(Ebook, on_delete=models.CASCADE)
    rating_time = models.IntegerField(default=0)
    rating_score = models.FloatField(default=0.0)


class UserLikeEbook(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    ebook = models.ForeignKey(Ebook, on_delete=models.CASCADE)
    like = models.BooleanField(default=False)


class CommentEbook(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    ebook = models.ForeignKey(Ebook, on_delete=models.CASCADE)
    comment = models.TextField()
    date = models.DateTimeField(auto_now_add=True)
    user_rating = models.ForeignKey(UserRatingEbook, on_delete=models.CASCADE)
    isApproved = models.BooleanField()


class FeedbackEbook(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    ebook = models.ForeignKey(Ebook, on_delete=models.CASCADE)
    name = models.CharField(max_length=64)
    email = models.EmailField(max_length=64)
    content = models.TextField()
    isProccessed = models.BooleanField()

    def send(self):
        subject = "Thắc mắc - phản hồi về sách điện tử"
        template = get_template("common/feedback/feedback_email_ebook.txt")
        context = {
            "name": self.name,
            "ebook": self.ebook,
            "email": self.email,
            "content": self.content,
            "sender": self.user.username,
        }
        message = template.render(context)
        send_mail(
            subject, message, PDsettings.DEFAULT_FROM_EMAIL, [PDsettings.ADMIN_EMAIL]
        )


class CategoryComic(models.Model):
    name = models.CharField(max_length=200)

    def __str__(self):
        return self.name

    def choice(self):
        category_list = CategoryComic.objects.all()
        choice = ((cat.id, cat) for cat in category_list)
        return choice

    def count_new_comic_of_category(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        new_comic_list = Comic.objects.filter(
            isActive=True, category=self, date__gt=threeDayBefore
        )
        return new_comic_list.count()

    def get_new_comic_list(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        category = get_object_or_404(CategoryComic, id=self.id)
        new_comics = Comic.objects.filter(
            isActive=True, category=category, date__gt=threeDayBefore
        ).order_by("-date")
        return new_comics

    def get_hot_comic_list(self):
        category = get_object_or_404(CategoryComic, id=self.id)
        hot_comics = Comic.objects.filter(
            rating_avgScore__gt=3.8, category=category
        ).order_by("-rating_avgScore")
        return hot_comics

    def get_most_downloaded_comic_list(self):
        category = get_object_or_404(CategoryComic, id=self.id)
        max_download_comics = Comic.objects.filter(
            downloadnum__gt=0, category=category
        ).order_by("-downloadnum")[:24]
        return max_download_comics

    def get_all_comic_list(self):
        category = get_object_or_404(CategoryComic, id=self.id)
        all_comics = Comic.objects.filter(isActive=True, category=category).order_by(
            "-date"
        )
        return all_comics


# class TagComic(models.Model):
#     name = models.CharField(max_length=64, unique=True)

#     def __str__(self):
#         return self.name
# class TagComic(models.Model):
#     slug = models.SlugField(unique=True)

# class TagComicTranslation(models.Model):
#     tag = models.ForeignKey(TagComic, related_name='translations', on_delete=models.CASCADE)
#     language_code = models.CharField(max_length=10)
#     name = models.CharField(max_length=100)

#     class Meta:
#         unique_together = ('tag', 'language_code')

#     def __str__(self):
#         return f"{self.name} ({self.language_code})"


class ComicScreenImage(models.Model):
    image = models.ImageField(
        upload_to="upload_images/", default="images/no-img-app.jpg"
    )

    def __str__(self):
        return self.image.name


class Comic(models.Model):
    name = models.CharField(max_length=200)
    post_by = models.ForeignKey(User, on_delete=models.CASCADE)
    author = models.CharField(max_length=200)
    link = models.URLField()
    image = models.ImageField(
        upload_to="upload_images/", default="images/no-img-comic.jpg"
    )
    screen_images = models.ManyToManyField(ComicScreenImage, blank=True)
    category = models.ForeignKey(CategoryComic, on_delete=models.CASCADE)
    tags = models.ManyToManyField(Tag)
    date = models.DateTimeField(auto_now_add=True)
    publish_date = models.DateField(auto_now_add=False, blank=True, null=True)
    downloadnum = models.IntegerField(default=0)
    newest_episode = models.CharField(max_length=50)
    description = models.TextField(blank=True, null=True, default="")
    capicity = models.CharField(max_length=50)
    isActive = models.BooleanField()
    point = models.IntegerField(default=0)
    rating_count = models.IntegerField(default=0)
    rating_avgScore = models.FloatField(default=0.0)
    view_count = models.IntegerField(default=0)
    like_count = models.IntegerField(default=0)

    def __str__(self):
        return self.name

    def get_absolute_url(self):
        return (
            "http://127.0.0.1/detail_comic/?comic_id=" + str(self.id) + "&m_id=m-comic"
        )

    def get_new_comic_list(self):
        today = datetime.today()
        threeDayBefore = today - timedelta(3)
        new_comics = Comic.objects.filter(
            isActive=True, date__gt=threeDayBefore
        ).order_by("-date")
        return new_comics

    def get_hot_comic_list(self):
        hot_comics = Comic.objects.filter(rating_avgScore__gt=3.8).order_by(
            "-rating_avgScore"
        )
        return hot_comics

    def get_most_downloaded_comic_list(self):
        max_download_comics = Comic.objects.filter(downloadnum__gt=0).order_by(
            "-downloadnum"
        )[:24]
        return max_download_comics

    def get_all_comic_list(self):
        all_comics = Comic.objects.filter(isActive=True).order_by("-date")
        return all_comics

    def get_comment_count(self):
        comment_list = CommentComic.objects.filter(comic=self)
        return comment_list.count()

    class ComicAdmin(admin.ModelAdmin):
        list_filter = ("name",)
        list_display = ("id", "name", "link", "image", "category")
        search_fields = ("name",)
        ordering = ("name",)

        def save_model(self, request, obj, form, change):
            try:
                oldComic = Comic.objects.get(id=obj.id)
                if oldComic.isActive != obj.isActive:
                    user_point = UserPoint.objects.get(user=obj.post_by)
                    if obj.isActive:
                        user_point.free_download_times = (
                            user_point.free_download_times + 1
                        )
                    else:
                        user_point.free_download_times = (
                            user_point.free_download_times - 1
                        )
                    user_point.save()
            except:
                try:
                    user_point = UserPoint.objects.get(user=obj.post_by)
                except:
                    user_point = UserPoint.objects.create(user=obj.post_by)
                if obj.isActive:
                    user_point.free_download_times = user_point.free_download_times + 1
                user_point.save()

            admin.ModelAdmin.save_model(self, request, obj, form, change)


class UserRatingComic(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    comic = models.ForeignKey(Comic, on_delete=models.CASCADE)
    rating_time = models.IntegerField(default=0)
    rating_score = models.FloatField(default=0.0)


class UserLikeComic(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    comic = models.ForeignKey(Comic, on_delete=models.CASCADE)
    like = models.BooleanField(default=False)


class CommentComic(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    comic = models.ForeignKey(Comic, on_delete=models.CASCADE)
    comment = models.TextField()
    date = models.DateTimeField(auto_now_add=True)
    user_rating = models.ForeignKey(UserRatingComic, on_delete=models.CASCADE)
    isApproved = models.BooleanField()


class FeedbackComic(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    comic = models.ForeignKey(Comic, on_delete=models.CASCADE)
    name = models.CharField(max_length=64)
    email = models.EmailField(max_length=64)
    content = models.TextField()
    isProccessed = models.BooleanField()

    def send(self):
        subject = "Thắc mắc - phản hồi về truyện tranh"
        template = get_template("common/feedback/feedback_email_comic.txt")
        context = {
            "name": self.name,
            "comic": self.comic,
            "email": self.email,
            "content": self.content,
            "sender": self.user.username,
        }
        message = template.render(context)
        send_mail(
            subject, message, PDsettings.DEFAULT_FROM_EMAIL, [PDsettings.ADMIN_EMAIL]
        )
    
