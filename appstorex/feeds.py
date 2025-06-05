from django.contrib.syndication.views import Feed

from appstorex.models import App, Comic, Ebook


class NewApps(Feed):
    title = "AppStoreX | New Apps"
    link = "/feeds/new_apps/"
    description = "Newest Apps in AppStoreX"

    def items(self):
        return App.objects.filter(isActive=True).order_by("-id")[:10]

    def item_title(self, item):
        return item.name


class HotApps(Feed):
    title = "AppStoreX | Hot Apps"
    link = "/feeds/hot_apps/"
    description = "Hot Apps in AppStoreX"

    def items(self):
        return App.objects.filter(rating_avgScore__gt=3.8).order_by("-rating_avgScore")[
            :10
        ]

    def item_title(self, item):
        return item.name


class MostDownloadApps(Feed):
    title = "AppStoreX | Most Download Apps"
    link = "/feeds/most_download_apps/"
    description = "Most Download Apps in AppStoreX"

    def items(self):
        return App.objects.filter(downloadnum__gt=0).order_by("-downloadnum")[:10]

    def item_title(self, item):
        return item.name


class NewEbooks(Feed):
    title = "AppStoreX | New Ebooks"
    link = "/feeds/new_ebooks/"
    description = "Newest Ebooks in AppStoreX"

    def items(self):
        return Ebook.objects.filter(isActive=True).order_by("-id")[:10]

    def item_title(self, item):
        return item.name


class HotEbooks(Feed):
    title = "AppStoreX | Hot Ebooks"
    link = "/feeds/hot_ebooks/"
    description = "Hot Ebooks in AppStoreX"

    def items(self):
        return Ebook.objects.filter(rating_avgScore__gt=3.8).order_by(
            "-rating_avgScore"
        )[:10]

    def item_title(self, item):
        return item.name


class MostDownloadEbooks(Feed):
    title = "AppStoreX | Most Download Ebooks"
    link = "/feeds/most_download_ebooks/"
    description = "Most Download Ebooks in AppStoreX"

    def items(self):
        return Ebook.objects.filter(downloadnum__gt=0).order_by("-downloadnum")[:10]

    def item_title(self, item):
        return item.name


class NewComics(Feed):
    title = "AppStoreX | New Comics"
    link = "/feeds/new_comics/"
    description = "Newest Comics in AppStoreX"

    def items(self):
        return Comic.objects.filter(isActive=True).order_by("-id")[:10]

    def item_title(self, item):
        return item.name


class HotComics(Feed):
    title = "AppStoreX | Hot Comics"
    link = "/feeds/hot_comics/"
    description = "Hot Comics in AppStoreX"

    def items(self):
        return Comic.objects.filter(rating_avgScore__gt=3.8).order_by(
            "-rating_avgScore"
        )[:10]

    def item_title(self, item):
        return item.name


class MostDownloadComics(Feed):
    title = "AppStoreX | Most Download Comics"
    link = "/feeds/most_download_comics/"
    description = "Most Download Comics in AppStoreX"

    def items(self):
        return Comic.objects.filter(downloadnum__gt=0).order_by("-downloadnum")[:10]

    def item_title(self, item):
        return item.name
