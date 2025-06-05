import os
import re

from captcha.fields import CaptchaField
from django import forms
from django.conf import settings
from django.contrib.auth.models import User
from django.core.exceptions import ObjectDoesNotExist
from django.utils.translation import gettext_lazy as _

from PDApp9.models import (OS, CategoryApp, CategoryComic, CategoryEbook,
                           OSVersion)
from PDApp9Project.settings import MEDIA_ROOT


class AccountForm(forms.Form):
    username = forms.CharField(label="Tên đăng nhập", max_length=30)
    email = forms.EmailField(label="Thư điện tử", required=False)
    password = forms.CharField(label="Mật khẩu", widget=forms.PasswordInput())


class RegistrationForm(forms.Form):
    username = forms.CharField(label="Tên đăng nhập", max_length=30)
    email = forms.EmailField(label="Thư điện tử")
    password1 = forms.CharField(label="Mật khẩu", widget=forms.PasswordInput())
    password2 = forms.CharField(label="Mật khẩu xác nhận", widget=forms.PasswordInput())

    def clean_password2(self):
        if "password1" in self.cleaned_data:
            password1 = self.cleaned_data["password1"]
            password2 = self.cleaned_data["password2"]
            if password1 == password2:
                return password2
        raise forms.ValidationError("Mật khẩu không đúng.")

    def clean_username(self):
        username = self.cleaned_data["username"]
        if not re.search(r"^\w+$", username):
            raise forms.ValidationError(
                "Tên đăng nhập chỉ chứa ký tự chữ cái hoặc dấu gạch dưới."
            )
        try:
            User.objects.get(username=username)
        except ObjectDoesNotExist:
            return username
        raise forms.ValidationError("Tên đăng nhập đã tồn tại")


class AppSaveForm(forms.Form):
    name = forms.CharField(label="Tên (*)", widget=forms.TextInput(attrs={"size": 45}))

    link = forms.URLField(
        label="Link tải (*)", widget=forms.TextInput(attrs={"size": 45})
    )

    tags = forms.CharField(
        label="Thẻ", required=False, widget=forms.TextInput(attrs={"size": 45})
    )

    publish_date = forms.DateField(
        label="Ngày phát hành (dd/mm/yyyy)",
        required=False,
        widget=forms.DateInput(attrs={"size": 45}),
    )

    newest_version = forms.CharField(
        label="Phiên bản (*)",
        required=False,
        widget=forms.TextInput(attrs={"size": 45}),
    )

    capicity = forms.CharField(
        label="Dung lượng (*)",
        required=False,
        widget=forms.TextInput(attrs={"size": 45}),
    )

    description = forms.CharField(
        label="Mô tả",
        required=False,
        widget=forms.Textarea(attrs={"cols": 40, "rows": 10}),
    )

    new_function = forms.CharField(
        label="Tính năng mới", required=False, widget=forms.Textarea()
    )

    point = forms.IntegerField(label="Điểm", required=False)

    os = forms.MultipleChoiceField(
        label="Hệ điều hành (*)",
        choices=[],  # sẽ gán trong __init__
    )

    osVersion = forms.MultipleChoiceField(
        label="Phiên bản hệ điều hành",
        choices=[],  # sẽ gán trong __init__
        required=False,
    )

    category = forms.ChoiceField(
        label="Thể loại (*)",
        choices=[],  # sẽ gán trong __init__
    )

    image = forms.ImageField(label="Hình ảnh", required=False)

    def __init__(self, *args, **kwargs):
        super(AppSaveForm, self).__init__(*args, **kwargs)

        # Khởi tạo động các lựa chọn
        self.fields["os"].choices = OS().choice()
        self.fields["osVersion"].choices = OSVersion().getChoiceOSVersion()
        self.fields["category"].choices = CategoryApp().choice()

    def handle_uploaded_file(self, file):
        save_path = os.path.join(settings.MEDIA_ROOT, "images", file.name)
        os.makedirs(os.path.dirname(save_path), exist_ok=True)
        with open(save_path, "wb+") as destination:
            for chunk in file.chunks():
                destination.write(chunk)


class EbookSaveForm(forms.Form):
    cate = CategoryEbook()

    name = forms.CharField(
        label="Tựa đề (*)", widget=forms.TextInput(attrs={"size": 45})
    )
    author = forms.CharField(
        label="Tác giả (*)", widget=forms.TextInput(attrs={"size": 45})
    )

    link = forms.URLField(
        label="Link tải (*)", widget=forms.TextInput(attrs={"size": 45})
    )

    tags = forms.CharField(
        label="Thẻ", required=False, widget=forms.TextInput(attrs={"size": 45})
    )
    publish_date = forms.DateField(
        label="Ngày xuất bản (dd/mm/yyyy)",
        required=False,
        widget=forms.DateTimeInput(attrs={"size": 45}),
    )
    newest_episode = forms.CharField(
        label="Tập (*)", required=False, widget=forms.TextInput(attrs={"size": 45})
    )

    capicity = forms.CharField(
        label="Dung lượng (*)",
        required=False,
        widget=forms.TextInput(attrs={"size": 45}),
    )
    description = forms.CharField(
        label="Tóm tắt",
        required=False,
        widget=forms.Textarea(attrs={"cols": 40, "rows": 10}),
    )

    point = forms.IntegerField(
        label="Điểm",
        required=False,
    )

    category = forms.ChoiceField(label="Thể loại (*)", choices=cate.choice())

    image = forms.ImageField(label="Hình ảnh", required=False)

    def clean_category(self):
        pass

    def handle_uploaded_file(self, file):
        # print type(file), "file.name=",file.name
        # print dir(file)
        destination = open(MEDIA_ROOT + "\\images" + file.name, "wb+")
        for chunk in file.chunks():
            destination.write(chunk)
        destination.close()


class ComicSaveForm(forms.Form):
    cate = CategoryComic()

    name = forms.CharField(
        label="Tựa đề (*)", widget=forms.TextInput(attrs={"size": 45})
    )
    author = forms.CharField(
        label="Tác giả (*)", widget=forms.TextInput(attrs={"size": 45})
    )

    link = forms.URLField(
        label="Link tải (*)", widget=forms.TextInput(attrs={"size": 45})
    )

    tags = forms.CharField(
        label="Thẻ", required=False, widget=forms.TextInput(attrs={"size": 45})
    )
    publish_date = forms.DateField(
        label="Ngày xuất bản (dd/mm/yyyy)",
        required=False,
        widget=forms.DateTimeInput(attrs={"size": 45}),
    )
    newest_episode = forms.CharField(
        label="Tập (*)", required=False, widget=forms.TextInput(attrs={"size": 45})
    )

    capicity = forms.CharField(
        label="Dung lượng (*)",
        required=False,
        widget=forms.TextInput(attrs={"size": 45}),
    )
    description = forms.CharField(
        label="Tóm tắt",
        required=False,
        widget=forms.Textarea(attrs={"cols": 40, "rows": 10}),
    )

    point = forms.IntegerField(
        label="Điểm",
        required=False,
    )

    category = forms.ChoiceField(label="Thể loại (*)", choices=cate.choice())

    image = forms.ImageField(label="Hình ảnh", required=False)

    def clean_category(self):
        pass

    def handle_uploaded_file(self, file):
        # print type(file), "file.name=",file.name
        # print dir(file)
        destination = open(MEDIA_ROOT + "\\images" + file.name, "wb+")
        for chunk in file.chunks():
            destination.write(chunk)
        destination.close()


class SearchForm(forms.Form):
    query = forms.CharField(
        label="Enter a keyword to search for",
        widget=forms.TextInput(attrs={"size": 32}),
    )


class FeedbackForm(forms.Form):
    name = forms.CharField(label=_("Tên"), required=False)
    email = forms.EmailField(label=_("Thư điện tử"), required=True)
    content = forms.CharField(
        label="Nội dung", widget=forms.Textarea(attrs={"row": 48})
    )
    captcha = CaptchaField()


class LangugeForm(forms.Form):
    language = forms.CharField(label="Ngôn ngữa", max_length=30)


class CaptchaForm(forms.Form):
    captcha = CaptchaField()
