from django.http import  Http404, HttpResponseRedirect, HttpResponse
from django.contrib.auth import logout, authenticate, login
from django.contrib.auth.models import User
from django.shortcuts import render, get_object_or_404, redirect
from django.template import RequestContext
from django.template.loader import render_to_string
from appstorex.form import *
from appstorex.models import *
from django.contrib.auth.decorators import login_required
from datetime import datetime, timedelta
from django.db.models import Q
from django.core.paginator import Paginator, InvalidPage, EmptyPage
from django.contrib import messages
#mlti language
from django.utils.translation import gettext as _
from django.views.decorators.cache import cache_page, never_cache
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.forms import AuthenticationForm

ITEMS_PER_PAGE = 6
COMMENTS_PER_PAGE = 4

APPS_PER_PAGE = 16
EBOOKS_PER_PAGE = 8
COMICS_PER_PAGE = 6

MAX_WEIGHT = 5

APPS_SEARCH_PER_PAGE = 15
EBOOKS_SEARCH_PER_PAGE = 9
COMICS_SEARCH_PER_PAGE = 6

APPS_RATING_PER_PAGE = 6
EBOOKS_RATING_PER_PAGE = 6
COMICS_RATING_PER_PAGE = 6

APPS_LIKE_PER_PAGE = 6
EBOOKS_LIKE_PER_PAGE = 6
COMICS_LIKE_PER_PAGE = 6

APPS_TAG_PER_PAGE = 6
EBOOKS_TAG_PER_PAGE = 6
COMICS_TAG_PER_PAGE = 6

#Common-------------------------------------------------------------------

# def loginForm(request):
#     form = AuthenticationForm(request)
#     variables = {'form': form}
#     return render(request, 'common/login_form.html', variables)

@csrf_exempt
def loginForm(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')

        user = authenticate(request, username=username, password=password)

        if user is not None:
            if user.is_active:
                login(request, user)

                # Render welcomeUser.html và truyền biến user vào context
                html = render_to_string("common/welcomeUser.html", {"user": user})
                return HttpResponse(html)

            else:
                return HttpResponse('deactive')
        else:
            return HttpResponse('fail')

    # Trường hợp GET
    from django.contrib.auth.forms import AuthenticationForm
    form = AuthenticationForm()
    return render(request, 'common/login_form.html', {'form': form})

def logout_page(request):
    logout(request)
    variables = {}
    return render(request, 'common/registry_login.html', variables)
    
# def register_page(request):
#     if request.method == 'POST':
#         form = RegistrationForm(request.POST)
#         if form.is_valid():
#             User.objects.create_user(
#                 username=form.cleaned_data['username'],
#                 email=form.cleaned_data['email'],
#                 password=form.cleaned_data['password1'],
#             )

#             return HttpResponseRedirect('/register/success')
#     else:
#         form = RegistrationForm()

#     formCaptcha = CaptchaForm()
#     variables = {'form': form, 'formCaptcha': formCaptcha}
#     return render(request, 'registration/register.html', variables)

def register_page(request):
    if request.method == 'POST':
        form = RegistrationForm(request.POST)
        if form.is_valid():
            User.objects.create_user(
                username=form.cleaned_data['username'],
                email=form.cleaned_data['email'],
                password=form.cleaned_data['password1'],
            )
            return HttpResponseRedirect('/register/success')
    else:
        form = RegistrationForm()

    formCaptcha = CaptchaForm()
    variables = {'form': form, 'formCaptcha': formCaptcha}
    return render(request, 'registration/register.html', variables)
 
@never_cache
@login_required
def account_page(request):
    formCaptcha = CaptchaForm()
    if request.method == 'POST':
        form = AccountForm(request.POST)
        if form.is_valid():
            user = User.objects.update(
                    email = form.cleaned_data['email'], 
                    )
            return HttpResponseRedirect('/account/update_success')
    else:
        user = request.user
        form = AccountForm({'username': user.username, 'email': user.email, 'password': user.password}) 
    variables = {'form': form, 'formCaptcha':formCaptcha}
    return render(request, 'registration/account.html', variables)
    
def welcomeUser(request):
    variables = {}
    return render(request, 'common/welcomeUser.html', variables)
    
@never_cache
@login_required
def submit_page(request):
    formSaveApp = AppSaveForm()
    formSaveEbook = EbookSaveForm()
    formSaveComic = ComicSaveForm()

    formCaptcha = CaptchaForm()    
    variables = {'formSaveApp': formSaveApp,'formSaveEbook': formSaveEbook, 'formSaveComic':formSaveComic, 'formCaptcha': formCaptcha}
    return render(request, 'common/submit.html', variables)
 
@never_cache    
def search_page(request):
    apps = ""
    ebooks = ""
    comics= ""
    show_tab = False
    query = ""
    # 'QueryDict' object has no attribute 'has_key'
    if request.method == 'POST':
        m_id = request.POST.get('m-id-to-search')
        query =  request.POST.get('keyword').strip()
        if query:
            keywords = query.split()
            q = Q()
            for keyword in keywords:
                q = q | Q(name__icontains=keyword) & Q(isActive=True)
            if m_id == "m-apps":     
                apps = App.objects.filter(q)
            elif m_id == "m-ebook":     
                ebooks = Ebook.objects.filter(q)
            elif m_id == "m-comic":     
                comics = Comic.objects.filter(q)
            else:
                apps = App.objects.filter(q)
                ebooks = Ebook.objects.filter(q)
                comics = Comic.objects.filter(q)
                show_tab = True
    else:
        query =  request.GET.get('keyword').strip()
        if query:
            keywords = query.split()
            q = Q()
            for keyword in keywords:
                q = q | Q(name__icontains=keyword) & Q(isActive=True)
            apps = App.objects.filter(q)
            ebooks = Ebook.objects.filter(q)
            comics = Comic.objects.filter(q)
            show_tab = True
            
    apps_paginator = Paginator(apps, APPS_SEARCH_PER_PAGE)
    ebooks_paginator = Paginator(ebooks, EBOOKS_SEARCH_PER_PAGE)
    comics_paginator = Paginator(comics, COMICS_SEARCH_PER_PAGE)
    
    paging_app = True
    paging_ebook = True
    paging_comic = True
    
    if request.GET.get('page_app'):
        page_app = int(request.GET.get('page_app', '1'))
    else:
        page_app = 1
        paging_app = False

    if request.GET.get('page_ebook'):
        page_ebook = int(request.GET.get('page_ebook', '1'))
    else:
        page_ebook = 1
        paging_ebook = False
        
    if request.GET.get('page_comic'):
        page_comic = int(request.GET.get('page_comic', '1'))
    else:
        page_comic = 1
        paging_comic = False
        
    try:
        apps_page = apps_paginator.page(page_app)
    except (EmptyPage, InvalidPage):
        apps_page = apps_paginator.page(apps_paginator.num_pages) 
    try:
        ebooks_page = ebooks_paginator.page(page_ebook)
    except (EmptyPage, InvalidPage):
        ebooks_page = ebooks_paginator.page(ebooks_paginator.num_pages)
    try:
        comics_page = comics_paginator.page(page_comic)
    except (EmptyPage, InvalidPage):
        comics_page = comics_paginator.page(comics_paginator.num_pages)
        
    ajax = request.GET.get('ajax')
    
    if ajax:
        if paging_app:
            variables = {'apps': apps_page, 'show_pagination': True}
            return render(request, 'common/search/tab_search_app.html', variables)
        elif paging_ebook:
            variables = {'ebooks': ebooks_page, 'show_pagination': True}
            return render(request, 'common/search/tab_search_ebook.html', variables)
        elif paging_comic:
            variables = {'comics': comics_page, 'show_pagination': True}
            return render(request, 'common/search/tab_search_comic.html', variables)            
                
    # Chu y cho nay 2 dau gach duoi luon ^^ title__icontains
    formCaptcha = CaptchaForm()       
    variables = {
        'apps': apps_page,
        'ebooks': ebooks_page,
        'comics': comics_page,
        'formCaptcha': formCaptcha,
        'keyword': query,
        'show_tab': show_tab,
        'show_pagination': True
    }
    
    return render(request, 'common/search.html', variables)
    
def addFeedbackCommon(request):
    if request.method == 'POST':
        captchaForm = CaptchaForm(request.POST)

        if captchaForm.is_valid():
            feedbackForm = FeedbackForm(request.POST)
            
            # Kiểm tra user đăng nhập hay không
            user = request.user if request.user.is_authenticated else None
            
            feedbackCommon = FeedbackCommon(
                user=user,
                name=feedbackForm.data.get('name', ''),
                email=feedbackForm.data.get('email', ''),
                content=feedbackForm.data.get('content', ''),
                isProccessed=False
            )
            
            try:
                feedbackCommon.send()
            except Exception as e:
                print("Error sending mail:", str(e))  # hoặc dùng logging
                return HttpResponse(0)
            
            feedbackCommon.save()
            return HttpResponse(1)
        else:
            return HttpResponse(-1)
        
@never_cache
def send_email_to_add_point(request):
    if request.method == 'POST':
        
        captchaForm = CaptchaForm(request.POST)

        if captchaForm.is_valid():
            email = request.POST.get('email');
            content = request.POST.get('content');
            
            try:
                _send_add_point_email(request, email, content);
                return HttpResponse(1)
            except:
                return HttpResponse(0)
        else:
            return HttpResponse(-1)
        
def _send_add_point_email(request, email, content):
    subject = 'Add point from user'
    template = get_template('common/user/add_point_email.txt')
    context = {
        'email': email,
        'content': content,
        'sender': request.user.username,
    }
    message = template.render(context)
    send_mail(subject, message, PDsettings.DEFAULT_FROM_EMAIL, [PDsettings.ADMIN_EMAIL])
    
@never_cache
@login_required
def get_rating_store_by_user(request):
    
    formCaptcha = CaptchaForm()
    
    rated_apps = set()
    rated_ebooks = set()
    rated_comics = set()
    
    user_rating_list = UserRating.objects.filter(user=request.user)
    user_rating_ebook_list = UserRatingEbook.objects.filter(user=request.user)
    user_rating_comic_list = UserRatingComic.objects.filter(user=request.user)
    
    for user_rating in user_rating_list:
        rated_apps.add(user_rating.app)
          
    for user_rating_ebook in user_rating_ebook_list:
        rated_ebooks.add(user_rating_ebook.ebook)   
    
    for user_rating_comic in user_rating_comic_list:
        rated_comics.add(user_rating_comic.comic)    
        
    rated_apps_paginator = Paginator(list(rated_apps), APPS_RATING_PER_PAGE)
    rated_ebooks_paginator = Paginator(list(rated_ebooks), EBOOKS_RATING_PER_PAGE)
    rated_comics_paginator = Paginator(list(rated_comics), COMICS_RATING_PER_PAGE)
    
    paging_app = True
    paging_ebook = True
    paging_comic = True
    
    if request.GET.get('page_app'):
        page_app = int(request.GET.get('page_app', '1'))
    else:
        page_app = 1
        paging_app = False

    if request.GET.get('page_ebook'):
        page_ebook = int(request.GET.get('page_ebook', '1'))
    else:
        page_ebook = 1
        paging_ebook = False
        
    if request.GET.get('page_comic'):
        page_comic = int(request.GET.get('page_comic', '1'))
    else:
        page_comic = 1
        paging_comic = False
        
    try:
        rated_apps_page = rated_apps_paginator.page(page_app)
    except (EmptyPage, InvalidPage):
        rated_apps_page = rated_apps_paginator.page(rated_apps_paginator.num_pages) 
    try:
        rated_ebooks_page = rated_ebooks_paginator.page(page_ebook)
    except (EmptyPage, InvalidPage):
        rated_ebooks_page = rated_ebooks_paginator.page(rated_ebooks_paginator.num_pages)
    try:
        rated_comics_page = rated_comics_paginator.page(page_comic)
    except (EmptyPage, InvalidPage):
        rated_comics_page = rated_comics_paginator.page(rated_comics_paginator.num_pages)
        
    ajax = request.GET.get('ajax')
    
    if ajax:
        if paging_app:
            variables = {'rated_apps': rated_apps_page, 'show_pagination': True}
            return render(request, 'common/user/app_rating_store.html', variables)
        elif paging_ebook:
            variables = {'rated_ebooks':rated_ebooks_page, 'show_pagination': True}
            return render(request, 'common/user/ebook_rating_store.html', variables)
        elif paging_comic:
            variables = {'rated_comics':rated_comics_page, 'show_pagination': True}
            return render(request, 'common/user/comic_rating_store.html', variables)
    
    variables = {'rated_apps': rated_apps_page, 'rated_ebooks':rated_ebooks_page, 'rated_comics':rated_comics_page,'show_pagination': True, 'formCaptcha': formCaptcha}
    return render(request, 'common/user/rating_store.html', variables)
    
def increase_download_count_app(request, app_id):
    app = App.objects.get(id=app_id)
    app.downloadnum += 1
    app.save()    
    return HttpResponse(1)

def get_the_same_apps(request, app):
    q = Q()
    for tag in app.tags.all():
        q = q | Q(tags__in=[tag]) & ~Q(id = app.id) & Q(isActive = True)
        same_app_list = App.objects.filter(q)[:4]
        return same_app_list

@never_cache 
@login_required  
def get_favorite_store_by_user(request):
    
    formCaptcha = CaptchaForm()
    
    favorite_apps = set()
    favorite_ebooks = set()
    favorite_comics = set()
    
    user_like_list = UserLike.objects.filter(user=request.user, like=True)
    user_like_ebook_list = UserLikeEbook.objects.filter(user=request.user, like=True)
    user_like_comic_list = UserLikeComic.objects.filter(user=request.user, like=True)
    
    for user_like in user_like_list:
        favorite_apps.add(user_like.app)    
    
    for user_like_ebook in user_like_ebook_list:
        favorite_ebooks.add(user_like_ebook.ebook)
        
    for user_like_comic in user_like_comic_list:
        favorite_comics.add(user_like_comic.comic) 
        
        
    favorite_apps_paginator = Paginator(list(favorite_apps), APPS_LIKE_PER_PAGE)
    favorite_ebooks_paginator = Paginator(list(favorite_ebooks), EBOOKS_LIKE_PER_PAGE)
    favorite_comics_paginator = Paginator(list(favorite_comics), COMICS_LIKE_PER_PAGE)
    
    paging_app = True
    paging_ebook = True
    paging_comic = True
    
    if request.GET.get('page_app'):
        page_app = int(request.GET.get('page_app', '1'))
    else:
        page_app = 1
        paging_app = False

    if request.GET.get('page_ebook'):
        page_ebook = int(request.GET.get('page_ebook', '1'))
    else:
        page_ebook = 1
        paging_ebook = False
        
    if request.GET.get('page_comic'):
        page_comic = int(request.GET.get('page_comic', '1'))
    else:
        page_comic = 1
        paging_comic = False
        
    try:
        favorite_apps_page = favorite_apps_paginator.page(page_app)
    except (EmptyPage, InvalidPage):
        favorite_apps_page = favorite_apps_paginator.page(favorite_apps_paginator.num_pages) 
    try:
        favorite_ebooks_page = favorite_ebooks_paginator.page(page_ebook)
    except (EmptyPage, InvalidPage):
        favorite_ebooks_page = favorite_ebooks_paginator.page(favorite_ebooks_paginator.num_pages)
    try:
        favorite_comics_page = favorite_comics_paginator.page(page_comic)
    except (EmptyPage, InvalidPage):
        favorite_comics_page = favorite_comics_paginator.page(favorite_comics_paginator.num_pages)
        
    ajax = request.GET.get('ajax')
    
    if ajax:
        if paging_app:
            variables = {'favorite_apps': favorite_apps_page, 'show_pagination': True}
            return render(request, 'common/user/app_favorite_store.html', variables)
        elif paging_ebook:
            variables = {'favorite_ebooks':favorite_ebooks_page, 'show_pagination': True}
            return render(request, 'common/user/ebook_favorite_store.html', variables)
        elif paging_comic:
            variables = {'favorite_comics':favorite_comics_page, 'show_pagination': True}
            return render(request, 'common/user/comic_favorite_store.html', variables)

    variables = {'favorite_apps': favorite_apps_page, 'favorite_ebooks': favorite_ebooks_page, 'favorite_comics': favorite_comics_page, 'show_pagination': True, 'formCaptcha': formCaptcha}
    return render(request, 'common/user/favorite_store.html', variables)
    
@never_cache 
def get_menu(request):
    variables = {}
    return render(request, 'common/menu/menu.html', variables)

@never_cache 
def get_user_point(request):
    try:
        userpoint, create = UserPoint.objects.get_or_create(user=request.user)
    except:
        userpoint = ""
    variables = {'userpoint': userpoint}
    return render(request, 'common/user/user_point.html', variables)

#App-----------------------------------------------------------------------

def check_to_download_app(request, app_id):
    if request.method == 'POST':  
        app = App.objects.get(id=app_id)

        user_point, create = UserPoint.objects.get_or_create(user=request.user)
        if app.point == 0:
            return HttpResponse('0')  
        if user_point.free_download_times > 0:
            user_point.free_download_times = user_point.free_download_times - 1
            user_point.save() 
            return HttpResponse("f" + str(user_point.free_download_times))
        elif user_point.point >= app.point:
            user_point.point = user_point.point - app.point
            user_point.save() 
            return HttpResponse("p"+ str(user_point.point))
        else:
            return HttpResponse('-1') 
    return HttpResponse(user_point.point)

def check_to_download_ebook(request, ebook_id):
    if request.method == 'POST':  
        ebook = Ebook.objects.get(id=ebook_id)

        user_point, create = UserPoint.objects.get_or_create(user=request.user)
        if ebook.point == 0:
            return HttpResponse('0')  
        if user_point.free_download_times > 0:
            user_point.free_download_times = user_point.free_download_times - 1
            user_point.save() 
            return HttpResponse("f" + str(user_point.free_download_times))
        elif user_point.point >= ebook.point:
            user_point.point = user_point.point - ebook.point
            user_point.save() 
            return HttpResponse("p"+ str(user_point.point))
        else:
            return HttpResponse('-1') 

@never_cache
def check_to_download_comic(request, comic_id):
    if request.method == 'POST':  
        comic = Comic.objects.get(id=comic_id)

        user_point, create = UserPoint.objects.get_or_create(user=request.user)
        if comic.point == 0:
            return HttpResponse('0')  
        if user_point.free_download_times > 0:
            user_point.free_download_times = user_point.free_download_times - 1
            user_point.save() 
            return HttpResponse("f" + str(user_point.free_download_times))
        elif user_point.point >= comic.point:
            user_point.point = user_point.point - comic.point
            user_point.save() 
            return HttpResponse("p"+ str(user_point.point))
        else:
            return HttpResponse('-1')     
@never_cache
def get_page_by_os(request, osName):
    app = App()
    tags = Tag.objects.filter(category='app').order_by('slug')
    for tag in tags:
        tag.weight = App.objects.filter(tags=tag, isActive=True).count()

    formCaptcha = CaptchaForm()

    try:
        os = get_object_or_404(OS, name=osName)
        category_list = CategoryApp.objects.filter(os=os)
        all_app_list = app.get_all_app_list_by_os(osName)
        new_app_list = app.get_new_app_list_by_os(osName)
        most_downloaded_app_list = app.get_most_downloaded_app_list_by_os(osName)
        hot_app_list = app.get_hot_app_list_by_os(osName)
    except Exception:
        category_list = ""
        all_app_list = ""
        new_app_list = ""
        most_downloaded_app_list = ""
        hot_app_list = ""

    paginators = {
        'all': Paginator(all_app_list, APPS_PER_PAGE),
        'new': Paginator(new_app_list, APPS_PER_PAGE),
        'download': Paginator(most_downloaded_app_list, APPS_PER_PAGE),
        'hot': Paginator(hot_app_list, APPS_PER_PAGE),
    }

    page_numbers = {}
    paging_flags = {}
    for key in ['all', 'new', 'download', 'hot']:
        page_param = f'page_{key}'
        if request.GET.get(page_param):
            page_numbers[key] = int(request.GET.get(page_param, '1'))
            paging_flags[key] = True
        else:
            page_numbers[key] = 1
            paging_flags[key] = False

    pages = {}
    for key in ['all', 'new', 'download', 'hot']:
        try:
            pages[key] = paginators[key].page(page_numbers[key])
        except (EmptyPage, InvalidPage):
            pages[key] = paginators[key].page(paginators[key].num_pages)

    ajax = request.GET.get('ajax')

    if ajax:
        if paging_flags['all']:
            variables = {'all_app_list': pages['all'], 'show_pagination': True}
            return render(request, 'app/tab/tab_all_app.html', variables)
        elif paging_flags['new']:
            variables = {'new_app_list': pages['new'], 'show_pagination': True}
            return render(request, 'app/tab/tab_new_app.html', variables)
        elif paging_flags['download']:
            variables = {'most_downloaded_app_list': pages['download'], 'show_pagination': True}
            return render(request, 'app/tab/tab_download_app.html', variables)
        elif paging_flags['hot']:
            variables = {'hot_app_list': pages['hot'], 'show_pagination': True}
            return render(request, 'app/tab/tab_hot_app.html', variables)
    else:
        variables = {
            'osName': osName,
            'show_pagination': True,
            'all_app_list': pages['all'],
            'new_app_list': pages['new'],
            'most_downloaded_app_list': pages['download'],
            'hot_app_list': pages['hot'],
            'tags': tags,
            'category_list': category_list,
            'formCaptcha': formCaptcha
        }
        return render(request, 'app/app_page.html', variables)

@never_cache
def app_page(request):    
    return get_page_by_os(request, 'iOS')

@never_cache
def home(request):    
    return render(request, 'common/home.html')

def get_apps_by_category(request, categoryId):
    
    category = CategoryApp.objects.get(id=categoryId)
    
    all_app_list = category.get_all_app_list()
    new_app_list = category.get_new_app_list()
    most_downloaded_app_list = category.get_most_downloaded_app_list()
    hot_app_list = category.get_hot_app_list()
    
    
    all_app_list_paginator = Paginator(all_app_list, APPS_PER_PAGE)
    new_app_list_paginator = Paginator(new_app_list, APPS_PER_PAGE)
    most_downloaded_app_list_paginator = Paginator(most_downloaded_app_list, APPS_PER_PAGE)
    hot_app_list_paginator = Paginator(hot_app_list, APPS_PER_PAGE)
    
    paging_all = True
    paging_new = True
    paging_download = True
    paging_hot = True
    
    if request.GET.get('page_all'):
        page_all = int(request.GET.get('page_all', '1'))
    else:
        page_all = 1
        paging_all = False

    if request.GET.get('page_new'):
        page_new = int(request.GET.get('page_new', '1'))
    else:
        page_new = 1
        paging_new = False
        
    if request.GET.get('page_download'):
        page_download = int(request.GET.get('page_download', '1'))
    else:
        page_download = 1
        paging_download = False
        
    if request.GET.get('page_hot'):
        page_hot = int(request.GET.get('page_hot', '1'))
    else:
        page_hot = 1
        paging_hot = False
        
    try:
        all_app_list_page = all_app_list_paginator.page(page_all)
    except (EmptyPage, InvalidPage):
        all_app_list_page = all_app_list_paginator.page(all_app_list_paginator.num_pages) 
    try:
        new_app_list_page = new_app_list_paginator.page(page_new)
    except (EmptyPage, InvalidPage):
        new_app_list_page = new_app_list_paginator.page(new_app_list_paginator.num_pages)
    try:
        most_downloaded_app_list_page = most_downloaded_app_list_paginator.page(page_download)
    except (EmptyPage, InvalidPage):
        most_downloaded_app_list_page = most_downloaded_app_list_paginator.page(most_downloaded_app_list_paginator.num_pages)
    try:
        hot_app_list_page = hot_app_list_paginator.page(page_hot)
    except (EmptyPage, InvalidPage):   
        hot_app_list_page = hot_app_list_paginator.page(hot_app_list_paginator.num_pages)
    
    ajax = request.GET.get('ajax')
       
    if ajax:
        if paging_all:
            variables = {'all_app_list':all_app_list_page, 'show_pagination': True}
            return render(request, 'app/tab/tab_all_app.html', variables)
        elif paging_new:
            variables = {'new_app_list':new_app_list_page, 'show_pagination': True}
            return render(request, 'app/tab/tab_new_app.html', variables)
        elif paging_download:
            variables = {'most_downloaded_app_list':most_downloaded_app_list_page, 'show_pagination': True}
            return render(request, 'app/tab/tab_download_app.html', variables)
        elif paging_hot:
            variables = {'hot_app_list':hot_app_list_page, 'show_pagination': True}
            return render(request, 'app/tab/tab_hot_app.html', variables)
    
    variables = {'category':category, 'show_pagination': True, 'all_app_list':all_app_list_page, 'new_app_list':new_app_list_page,'most_downloaded_app_list':most_downloaded_app_list_page,'hot_app_list':hot_app_list_page}
    return render(request, 'app/tab/tab_home.html', variables)

def get_categories_by_os(request, osName):
    try:
        os = get_object_or_404(OS, name=osName)
        category_list = CategoryApp.objects.filter(os=os)
    except:
        category_list=""
    variables = {'category_list':category_list}
    return render(request, 'app/category/category_list.html', variables)

def get_apps_by_os(request, osName): 
    
    app = App()
    try:
        all_app_list = app.get_all_app_list_by_os(osName)
        new_app_list = app.get_new_app_list_by_os(osName)
        most_downloaded_app_list = app.get_most_downloaded_app_list_by_os(osName)
        hot_app_list = app.get_hot_app_list_by_os(osName)
    except:
        all_app_list = ""
        new_app_list = ""
        most_downloaded_app_list = ""
        hot_app_list = ""   
        
    all_app_list_paginator = Paginator(all_app_list, APPS_PER_PAGE)
    new_app_list_paginator = Paginator(new_app_list, APPS_PER_PAGE)
    most_downloaded_app_list_paginator = Paginator(most_downloaded_app_list, APPS_PER_PAGE)
    hot_app_list_paginator = Paginator(hot_app_list, APPS_PER_PAGE)
    
    paging_all = True
    paging_new = True
    paging_download = True
    paging_hot = True
    
    if request.GET.get('page_all'):
        page_all = int(request.GET.get('page_all', '1'))
    else:
        page_all = 1
        paging_all = False

    if request.GET.get('page_new'):
        page_new = int(request.GET.get('page_new', '1'))
    else:
        page_new = 1
        paging_new = False
        
    if request.GET.get('page_download'):
        page_download = int(request.GET.get('page_download', '1'))
    else:
        page_download = 1
        paging_download = False
        
    if request.GET.get('page_hot'):
        page_hot = int(request.GET.get('page_hot', '1'))
    else:
        page_hot = 1
        paging_hot = False
        
    try:
        all_app_list_page = all_app_list_paginator.page(page_all)
    except (EmptyPage, InvalidPage):
        all_app_list_page = all_app_list_paginator.page(all_app_list_paginator.num_pages) 
    try:
        new_app_list_page = new_app_list_paginator.page(page_new)
    except (EmptyPage, InvalidPage):
        new_app_list_page = new_app_list_paginator.page(new_app_list_paginator.num_pages)
    try:
        most_downloaded_app_list_page = most_downloaded_app_list_paginator.page(page_download)
    except (EmptyPage, InvalidPage):
        most_downloaded_app_list_page = most_downloaded_app_list_paginator.page(most_downloaded_app_list_paginator.num_pages)
    try:
        hot_app_list_page = hot_app_list_paginator.page(page_hot)
    except (EmptyPage, InvalidPage):   
        hot_app_list_page = hot_app_list_paginator.page(hot_app_list_paginator.num_pages)
    
    ajax = request.GET.get('ajax')
       
    if ajax:
        if paging_all:
            variables = {'all_app_list':all_app_list_page, 'show_pagination': True}
            return render(request, 'app/tab/tab_all_app.html', variables)
        elif paging_new:
            variables = {'new_app_list':new_app_list_page, 'show_pagination': True}
            return render(request, 'app/tab/tab_new_app.html', variables)
        elif paging_download:
            variables = {'most_downloaded_app_list':most_downloaded_app_list_page, 'show_pagination': True}
            return render(request, 'app/tab/tab_download_app.html', variables)
        elif paging_hot:
            variables = {'hot_app_list':hot_app_list_page, 'show_pagination': True}
            return render(request, 'app/tab/tab_hot_app.html', variables)
    
    variables = {'show_pagination': True, 'all_app_list':all_app_list_page,'new_app_list':new_app_list_page,'most_downloaded_app_list':most_downloaded_app_list_page,'hot_app_list':hot_app_list_page}
    return render(request, 'app/tab/tab_home.html', variables)

@never_cache
def detail_app_page(request):
    app_id = request.GET.get('app_id')
    app = App.objects.get(id=app_id)
    
    app.view_count += 1
    
    app.save()
    
    try:
        comment_list = Comment.objects.filter(app=app).order_by("-id")
    except:
        comment_list = ""
    form = CaptchaForm()
    
    paginator = Paginator(comment_list, COMMENTS_PER_PAGE)
    try:
        page = int(request.GET.get('page', '1'))
    except ValueError:
        page = 1
    try:
        comments_page = paginator.page(page)
    except (EmptyPage, InvalidPage):
        comments_page = paginator.page(paginator.num_pages)
    
    feedbackForm = FeedbackForm()
    ajax = request.GET.get('ajax')
    
    #for i in range(paginator.num_pages):
        
    
    the_same_app_list = get_the_same_apps(request, app)
    
    try:
        userpoint, create = UserPoint.objects.get_or_create(user=request.user)
    except:
        userpoint = ""
        
    try:
        user_like, create = UserLike.objects.get_or_create(app=app, user=request.user)
    except:
        user_like = ""
    if ajax:
        variables = {'user_like': user_like, 'app':app, 'app_id': app_id, 'formCaptcha': form, 'comment_list': comments_page, 'show_pagination': True, 'feedbackForm': feedbackForm}
        return render(request, 'app/comment/comment_list.html', variables)
    else:
        variables = {'userpoint':userpoint, 'user_like': user_like, 'app_id': app_id, 'the_same_app_list':the_same_app_list, 'app':app, 'formCaptcha': form, 'comment_list': comments_page, 'show_pagination': True, 'feedbackForm': feedbackForm}
        return render(request, 'app/detail_app.html', variables)
    
def update_like_count_app(request, app_id):
    if request.method == 'POST':
        like_post = request.POST.get('like')
        like = False
        if like_post == "1":
            like = True
            
        app = App.objects.get(id=app_id)

        user_like, create = UserLike.objects.get_or_create(app=app, user=request.user)
        
        user_like.like = like
        
        user_like.save()
        
        if like:
            app.like_count += 1
        else:
            app.like_count -= 1
       
        app.save()
       
    return HttpResponse('complete')

def get_user_like_app(request):
    if request.method == 'POST':
        app_id = request.POST.get('app_id')
        app = App.objects.get(id=app_id)
        
        try:
            user_like, create = UserLike.objects.get_or_create(app=app, user=request.user)
        except:
            user_like = ""
            
        variables = {'user_like': user_like}
        return render(request, 'app/user/like_user.html', variables)  
        
@never_cache
@csrf_exempt
@login_required
def rating_app(request):
    if request.method == 'POST':
        app_id = request.POST.get('app_id')
        score = request.POST.get('score')
        app = App.objects.get(id=app_id)
        user_rating, create = UserRating.objects.get_or_create(app=app, user=request.user)
        
        old_rating_count = app.rating_count
        if user_rating.rating_score == 0.0:
            app.rating_count = old_rating_count + 1
            sum_score = app.rating_avgScore*old_rating_count + float(score)
            app.rating_avgScore = sum_score/app.rating_count
        else:
            sum_score = app.rating_avgScore*old_rating_count + float(score) - user_rating.rating_score
            app.rating_avgScore = sum_score/app.rating_count
            
        user_rating.rating_time = user_rating.rating_time + 1
        user_rating.rating_score = float(score)
        user_rating.save()
        app.save()
        variables = RequestContext(request)
        return render(request, 'app/average_rating.html', variables)
    elif request.GET.get('ajax'):
        app_id = request.GET.get('app_id')
        app = App.objects.get(id=app_id)
        variables = {'app':app}
        return render(request, 'app/average_rating.html', variables)  
    
@never_cache
def tag_app_page(request, tag_name):
    # Lấy tag thuộc category 'app'
    tag = get_object_or_404(Tag, slug=tag_name, category='app')

    # Lấy các App có tag này
    apps = App.objects.filter(tags=tag, isActive=True).order_by('-id')
    
    paginator = Paginator(apps, APPS_TAG_PER_PAGE)

    try:
        page = int(request.GET.get('page', '1'))
    except ValueError:
        page = 1

    try:
        apps_page = paginator.page(page)
    except (EmptyPage, InvalidPage):
        apps_page = paginator.page(paginator.num_pages)

    variables = {
        'apps': apps_page,
        'tag_name': tag_name,
        'show_tags': True,
        'show_user': True,
        'show_pagination': True
    }

    ajax = request.GET.get('ajax')

    if ajax:
        return render(request, 'app/tag_app.html', variables)
    return render(request, 'app/tag_app_page.html', variables)

def get_app_save_form(request):
    formSaveApp = AppSaveForm()
    formCaptcha = CaptchaForm()    
    variables = {'formSaveApp': formSaveApp, 'formCaptcha': formCaptcha}   
    return render(request, 'app/app_save_form.html', variables)

def get_ebook_save_form(request):
    formSaveEbook = EbookSaveForm()
    formCaptcha = CaptchaForm()    
    variables = {'formSaveEbook': formSaveEbook, 'formCaptcha': formCaptcha}   
    return render(request, 'ebook/ebook_save_form.html', variables)

def get_comic_save_form(request):
    formSaveComic = ComicSaveForm()
    formCaptcha = CaptchaForm()    
    variables = {'formSaveComic': formSaveComic, 'formCaptcha': formCaptcha}   
    return render(request, 'comic/comic_save_form.html', variables)

@never_cache
@login_required 
def app_save_page(request):
    ajax = request.GET.get('ajax')
    
    if request.method == 'POST':    
        formSaveApp = AppSaveForm(request.POST, request.FILES)
        if formSaveApp.is_valid():
            if request.GET.get('app_id'):
                app_id = request.GET.get('app_id')
            else:
                app_id = -1

            app = _app_save(request, formSaveApp, app_id)

                
            try:
                formSaveApp.handle_uploaded_file(request.FILES['image'])
            except:
                pass
            formCaptcha = CaptchaForm()
            variables = {
                                                     'app': app,
                                                     'show_tags': True,
                                                     'show_edit': True,
                                                     'formCaptcha': formCaptcha
                                                     }
            
            user_point, create = UserPoint.objects.get_or_create(user=request.user)
            user_point.point = user_point.point + 1
            user_point.save()
            
            if ajax:
                #return HttpResponse('failure')
                return render(request, 'app/app_review.html', variables)
            else:
                return render(request, 'app/submit_app_done.html', variables)
                
        elif ajax:
            return HttpResponse('failure')
        
    elif request.GET.get('app_id'):
        app_id = request.GET.get('app_id')
        link=''
        name = ''
        tags = ''
        newest_version = ''
        description=''
        capicity = 0  
        point = 0
        os=()
        osVersion=()
        try:
            app = App.objects.get(id=app_id)
            category = app.category
            name = app.name
            for oss in app.os.all():
                os += (oss.id, )
            for osV in app.osVersion.all():
                osVersion += (osV.id, )
            link = app.link
            request.FILES['image']=app.image
            image = app.image
            tags = '|'.join(tag.name for tag in app.tags.all())  
            publish_date = app.publish_date
            newest_version = app.newest_version
            description=app.description
            new_function = app.new_function
            capicity = app.capicity
            point = app.point

        except ObjectDoesNotExist:
            pass
        formSaveApp = AppSaveForm({
                                 'link': link,
                                 'name': name,
                                 'tags': tags,
                                 'image': image,
                                 'os': os,
                                 'osVersion': osVersion,
                                 'category': category.id,
                                 'publish_date':publish_date,
                                 'newest_version':newest_version,
                                 'description':description,
                                 'new_function': new_function,
                                 'capicity':capicity,
                                 'point': point
                                 }, {'image': image})
        #form.image = image
    else:
        formSaveApp = AppSaveForm()
    formCaptcha = CaptchaForm()    
    variables = {'formSaveApp': formSaveApp, 'app_id':app_id, 'formCaptcha': formCaptcha}
    
    if ajax:
        return render(request, 'app/app_save_form.html', variables)
    else:
        return render(request, 'app/app_save.html', variables)

# def _app_save(request, form, app_id):
  
#     category = CategoryApp.objects.get(id=int(form.data['category']))
    
#     if app_id == -1:
#         app =  App.objects.create(category=category, post_by=request.user)
#     else:
#         app = App.objects.get(id=app_id)
#         app.tags = ""

#     app.category = category
#     #update  title.
#     app.name = form.cleaned_data['name']
    
#     #if the s is being update, clear old tag list.

#     #create new tag list
#     tag_names = form.cleaned_data['tags'].split('|')
#     for tag_name in tag_names:
#         if tag_name == "" or tag_name == " ":
#             tag, dummy = TagApp.objects.get_or_create(name=category.name)
#         else:
#             tag, dummy = TagApp.objects.get_or_create(name=tag_name)
#         app.tags.add(tag)  
    
    
#     app.os = form.cleaned_data['os']
#     app.osVersion = form.cleaned_data['osVersion']
#     app.link = form.cleaned_data['link']
#     if form.cleaned_data['image']:
#         app.image = form.cleaned_data['image'] 
#     app.publish_date = form.cleaned_data['publish_date']
#     app.newest_version = form.cleaned_data['newest_version']
#     if form.cleaned_data['description']:
#         app.description = form.cleaned_data['description']
#     else:
#         app.description = ""
#     app.new_function = form.cleaned_data['new_function']
#     app.capicity = form.cleaned_data['capicity']
    
#     app.point = form.cleaned_data['point']
#     if app.point is None:
#         app.point = 0
#     #save  to database
#     app.save()
#     return app
def _app_save(request, form, app_id):
    category = CategoryApp.objects.get(id=int(form.data['category']))

    if app_id == -1:
        # Tạo mới app với category và người post
        app = App.objects.create(category=category, post_by=request.user)
    else:
        # Lấy app hiện tại và xóa tag cũ
        app = App.objects.get(id=app_id)
        app.tags.clear()  # Xóa tất cả tag cũ

    # Cập nhật các trường
    app.category = category
    app.name = form.cleaned_data['name']

    # Tạo danh sách tag mới
    tag_names = form.cleaned_data['tags'].split('|')
    for tag_name in tag_names:
        tag_name = tag_name.strip()
        if not tag_name:
            # Nếu tag_name rỗng, có thể bỏ qua hoặc gán tag theo category (tuỳ bạn)
            # Ở đây mình bỏ qua tag rỗng
            continue
        tag, created = Tag.objects.get_or_create(name=tag_name, defaults={'category': category})
        app.tags.add(tag)

    app.os = form.cleaned_data['os']
    app.osVersion = form.cleaned_data['osVersion']
    app.link = form.cleaned_data['link']

    if form.cleaned_data.get('image'):
        app.image = form.cleaned_data['image']

    app.publish_date = form.cleaned_data['publish_date']
    app.newest_version = form.cleaned_data['newest_version']
    app.description = form.cleaned_data.get('description', '') or ''
    app.new_function = form.cleaned_data['new_function']
    app.capicity = form.cleaned_data['capicity']

    app.point = form.cleaned_data.get('point') or 0

    app.save()
    return app

# @cache_page(60 * 15)  
# def tag_app_cloud_page(request):

#     tags = TagApp.objects.order_by('name')
    
#     for tag in tags:
#         tag.weight = App.objects.filter(tags=tag, isActive=True).count()
        
#     variables = {'tags': tags}
    
#     return render(request, 'app/tag_app_cloud_page.html', variables)
    
# def ajax_tag_autocomplete(request):
#     q = request.GET.get('q')
#     if q:
#         tags = TagApp.objects.filter(name__istartswith=q)[:10]
#         return HttpResponse('\n'.join(tag.name for tag in tags))
#     return HttpResponse()

@cache_page(60 * 15)
def tag_app_cloud_page(request):
    tags = Tag.objects.order_by('name')  
    
    # Tính trọng số weight cho từng tag (số app active có tag đó)
    for tag in tags:
        tag.weight = App.objects.filter(tags=tag, isActive=True).count()
    
    variables = {'tags': tags}
    return render(request, 'app/tag_app_cloud_page.html', variables)

def ajax_tag_autocomplete(request):
    q = request.GET.get('q', '')
    if q:
        tags = Tag.objects.filter(name__istartswith=q)[:10]
        # Trả về tên các tag nối thành chuỗi ngăn cách bằng \n
        return HttpResponse('\n'.join(tag.name for tag in tags))
    return HttpResponse('')  # Nếu không có q thì trả về chuỗi rỗng

@never_cache
def addCommentApp(request):
    if request.method == 'POST':
        app_id = request.POST.get('app_id')
        app = App.objects.get(id=app_id)
        comment = request.POST.get('comment')
        
        form = CaptchaForm(request.POST)

        # Validate the form: the captcha field will automatically
        # check the input
        if form.is_valid():
            user_rating, create = UserRating.objects.get_or_create(app=app, user=request.user)
            comment_ob = Comment.objects.create(app=app, user=request.user, comment=comment, user_rating=user_rating, isApproved=False)
            comment_ob.save()
            comment_list = Comment.objects.filter(app=app).order_by('-date')
            
            paginator = Paginator(comment_list, COMMENTS_PER_PAGE)
            try:
                page = int(request.GET.get('page', '1'))
            except ValueError:
                page = 1
            try:
                comments_page = paginator.page(page)
            except (EmptyPage, InvalidPage):
                comments_page = paginator.page(paginator.num_pages)
            
            variables = {'comment_list': comments_page, 'show_pagination': True, 'app_id':app_id}
            return render(request, 'app/comment/comment_list.html', variables)
        else:
            return HttpResponse(-1)

@never_cache
def addFeedbackApp(request):
    if request.method == 'POST':
        app_id = request.POST.get('app_id')
        app = App.objects.get(id=app_id)
        
        captchaForm = CaptchaForm(request.POST)

        if captchaForm.is_valid():
            feedbackForm = FeedbackForm(request.POST)
            feedbackApp = FeedbackApp(
                    app = app,
                    user = request.user,
                    name = feedbackForm.data['name'],
                    email = feedbackForm.data['email'],
                    content = feedbackForm.data['content'],
                    isProccessed = False
                    )
            
            try:
                feedbackApp.send()
            except:
                return HttpResponse(0)
            
            feedbackApp.save()
            return HttpResponse(1)
        else:
            return HttpResponse(-1)


#Ebook---------------------------------------------------------------------

# @never_cache   
# def get_ebook_page(request):
#     ebook = Ebook()
    
#     tags = TagEbook.objects.order_by('name')
    
#     # Calculate tag, min, max counts
#     min_count = max_count = 0
    
#     for tag in tags:
#         tag.weight = Ebook.objects.filter(tags=tag, isActive=True).count()

#     formCaptcha = CaptchaForm()
    
#     try:
#         category_list = CategoryEbook.objects.all()
#         all_ebook_list = ebook.get_all_ebook_list()
#         new_ebook_list = ebook.get_new_ebook_list()
#         most_downloaded_ebook_list = ebook.get_most_downloaded_ebook_list()
#         hot_ebook_list = ebook.get_hot_ebook_list()
#     except:
#         category_list = "" 
#         all_ebook_list = ""
#         new_ebook_list = ""
#         most_downloaded_ebook_list = ""
#         hot_ebook_list = ""
    
#     all_ebook_list_paginator = Paginator(all_ebook_list, EBOOKS_PER_PAGE)
#     new_ebook_list_paginator = Paginator(new_ebook_list, EBOOKS_PER_PAGE)
#     most_downloaded_ebook_list_paginator = Paginator(most_downloaded_ebook_list, EBOOKS_PER_PAGE)
#     hot_ebook_list_paginator = Paginator(hot_ebook_list, EBOOKS_PER_PAGE)
    
#     paging_all = True
#     paging_new = True
#     paging_download = True
#     paging_hot = True
    
#     if request.GET.get('page_all'):
#         page_all = int(request.GET.get('page_all', '1'))
#     else:
#         page_all = 1
#         paging_all = False

#     if request.GET.get('page_new'):
#         page_new = int(request.GET.get('page_new', '1'))
#     else:
#         page_new = 1
#         paging_new = False
        
#     if request.GET.get('page_download'):
#         page_download = int(request.GET.get('page_download', '1'))
#     else:
#         page_download = 1
#         paging_download = False
        
#     if request.GET.get('page_hot'):
#         page_hot = int(request.GET.get('page_hot', '1'))
#     else:
#         page_hot = 1
#         paging_hot = False
        
#     try:
#         all_ebook_list_page = all_ebook_list_paginator.page(page_all)
#     except (EmptyPage, InvalidPage):
#         all_ebook_list_page = all_ebook_list_paginator.page(all_ebook_list_paginator.num_pages) 
#     try:
#         new_ebook_list_page = new_ebook_list_paginator.page(page_new)
#     except (EmptyPage, InvalidPage):
#         new_ebook_list_page = new_ebook_list_paginator.page(new_ebook_list_paginator.num_pages)
#     try:
#         most_downloaded_ebook_list_page = most_downloaded_ebook_list_paginator.page(page_download)
#     except (EmptyPage, InvalidPage):
#         most_downloaded_ebook_list_page = most_downloaded_ebook_list_paginator.page(most_downloaded_ebook_list_paginator.num_pages)
#     try:
#         hot_ebook_list_page = hot_ebook_list_paginator.page(page_hot)
#     except (EmptyPage, InvalidPage):   
#         hot_ebook_list_page = hot_ebook_list_paginator.page(hot_ebook_list_paginator.num_pages)
    
#     ajax = request.GET.get('ajax')
       
#     if ajax:
#         if paging_all:
#             variables = {'all_ebook_list': all_ebook_list_page, 'show_pagination': True}
#             return render(request, 'ebook/tab/tab_all_ebook.html', variables)
#         elif paging_new:
#             variables = {'new_ebook_list': new_ebook_list_page, 'show_pagination': True}
#             return render(request, 'ebook/tab/tab_new_ebook.html', variables)
#         elif paging_download:
#             variables = {'most_downloaded_ebook_list': most_downloaded_ebook_list_page, 'show_pagination': True}
#             return render(request, 'ebook/tab/tab_download_ebook.html', variables)
#         elif paging_hot:
#             variables = {'hot_ebook_list': hot_ebook_list_page, 'show_pagination': True}
#             return render(request, 'ebook/tab/tab_hot_ebook.html', variables)
#     else:    
#         variables = {
#             'show_pagination': True,
#             'all_ebook_list': all_ebook_list_page,
#             'new_ebook_list': new_ebook_list_page,
#             'most_downloaded_ebook_list': most_downloaded_ebook_list_page,
#             'hot_ebook_list': hot_ebook_list_page,
#             'tags': tags,
#             'category_list': category_list,
#             'formCaptcha': formCaptcha
#         }
#         return render(request, 'ebook/ebook_page.html', variables)
@never_cache
def get_ebook_page(request):
    ebook = Ebook()

    # Lấy tag category='ebook' và order by name
    tags = Tag.objects.filter(category='ebook').order_by('name')

    # Tính trọng số weight cho từng tag (số ebook active có tag đó)
    for tag in tags:
        tag.weight = Ebook.objects.filter(tags=tag, isActive=True).count()

    formCaptcha = CaptchaForm()

    try:
        category_list = CategoryEbook.objects.all()
        all_ebook_list = ebook.get_all_ebook_list()
        new_ebook_list = ebook.get_new_ebook_list()
        most_downloaded_ebook_list = ebook.get_most_downloaded_ebook_list()
        hot_ebook_list = ebook.get_hot_ebook_list()
    except Exception:
        category_list = []
        all_ebook_list = []
        new_ebook_list = []
        most_downloaded_ebook_list = []
        hot_ebook_list = []

    # Tạo paginator cho từng list
    paginators = {
        'all': Paginator(all_ebook_list, EBOOKS_PER_PAGE),
        'new': Paginator(new_ebook_list, EBOOKS_PER_PAGE),
        'download': Paginator(most_downloaded_ebook_list, EBOOKS_PER_PAGE),
        'hot': Paginator(hot_ebook_list, EBOOKS_PER_PAGE),
    }

    # Lấy page số từ GET param, mặc định 1, và đánh cờ paging
    page_numbers = {}
    paging_flags = {}
    for key in ['all', 'new', 'download', 'hot']:
        page_param = f'page_{key}'
        if request.GET.get(page_param):
            try:
                page_numbers[key] = int(request.GET.get(page_param, '1'))
                paging_flags[key] = True
            except ValueError:
                page_numbers[key] = 1
                paging_flags[key] = False
        else:
            page_numbers[key] = 1
            paging_flags[key] = False

    # Lấy trang hiện tại, nếu lỗi thì lấy trang cuối
    pages = {}
    for key in ['all', 'new', 'download', 'hot']:
        try:
            pages[key] = paginators[key].page(page_numbers[key])
        except (EmptyPage, InvalidPage):
            pages[key] = paginators[key].page(paginators[key].num_pages)

    ajax = request.GET.get('ajax')

    if ajax:
        if paging_flags['all']:
            variables = {'all_ebook_list': pages['all'], 'show_pagination': True}
            return render(request, 'ebook/tab/tab_all_ebook.html', variables)
        elif paging_flags['new']:
            variables = {'new_ebook_list': pages['new'], 'show_pagination': True}
            return render(request, 'ebook/tab/tab_new_ebook.html', variables)
        elif paging_flags['download']:
            variables = {'most_downloaded_ebook_list': pages['download'], 'show_pagination': True}
            return render(request, 'ebook/tab/tab_download_ebook.html', variables)
        elif paging_flags['hot']:
            variables = {'hot_ebook_list': pages['hot'], 'show_pagination': True}
            return render(request, 'ebook/tab/tab_hot_ebook.html', variables)
    else:
        variables = {
            'show_pagination': True,
            'all_ebook_list': pages['all'],
            'new_ebook_list': pages['new'],
            'most_downloaded_ebook_list': pages['download'],
            'hot_ebook_list': pages['hot'],
            'tags': tags,
            'category_list': category_list,
            'formCaptcha': formCaptcha
        }
        return render(request, 'ebook/ebook_page.html', variables)

def get_ebooks_by_category(request, categoryId):
    
    category = CategoryEbook.objects.get(id=categoryId)
    
    all_ebook_list = category.get_all_ebook_list()
    new_ebook_list = category.get_new_ebook_list()
    most_downloaded_ebook_list = category.get_most_downloaded_ebook_list()
    hot_ebook_list = category.get_hot_ebook_list()
    
    all_ebook_list_paginator = Paginator(all_ebook_list, EBOOKS_PER_PAGE)
    new_ebook_list_paginator = Paginator(new_ebook_list, EBOOKS_PER_PAGE)
    most_downloaded_ebook_list_paginator = Paginator(most_downloaded_ebook_list, EBOOKS_PER_PAGE)
    hot_ebook_list_paginator = Paginator(hot_ebook_list, EBOOKS_PER_PAGE)
    
    paging_all = True
    paging_new = True
    paging_download = True
    paging_hot = True
    
    if request.GET.get('page_all'):
        page_all = int(request.GET.get('page_all', '1'))
    else:
        page_all = 1
        paging_all = False

    if request.GET.get('page_new'):
        page_new = int(request.GET.get('page_new', '1'))
    else:
        page_new = 1
        paging_new = False
        
    if request.GET.get('page_download'):
        page_download = int(request.GET.get('page_download', '1'))
    else:
        page_download = 1
        paging_download = False
        
    if request.GET.get('page_hot'):
        page_hot = int(request.GET.get('page_hot', '1'))
    else:
        page_hot = 1
        paging_hot = False
        
    try:
        all_ebook_list_page = all_ebook_list_paginator.page(page_all)
    except (EmptyPage, InvalidPage):
        all_ebook_list_page = all_ebook_list_paginator.page(all_ebook_list_paginator.num_pages) 
    try:
        new_ebook_list_page = new_ebook_list_paginator.page(page_new)
    except (EmptyPage, InvalidPage):
        new_ebook_list_page = new_ebook_list_paginator.page(new_ebook_list_paginator.num_pages)
    try:
        most_downloaded_ebook_list_page = most_downloaded_ebook_list_paginator.page(page_download)
    except (EmptyPage, InvalidPage):
        most_downloaded_ebook_list_page = most_downloaded_ebook_list_paginator.page(most_downloaded_ebook_list_paginator.num_pages)
    try:
        hot_ebook_list_page = hot_ebook_list_paginator.page(page_hot)
    except (EmptyPage, InvalidPage):   
        hot_ebook_list_page = hot_ebook_list_paginator.page(hot_ebook_list_paginator.num_pages)
    
    ajax = request.GET.get('ajax')
       
    if ajax:
        if paging_all:
            variables = {'all_ebook_list':all_ebook_list_page, 'show_pagination': True}
            return render(request, 'ebook/tab/tab_all_ebook.html', variables)
        elif paging_new:
            variables = {'new_ebook_list':new_ebook_list_page, 'show_pagination': True}
            return render(request, 'ebook/tab/tab_new_ebook.html', variables)
        elif paging_download:
            variables = {'most_downloaded_ebook_list':most_downloaded_ebook_list_page, 'show_pagination': True}
            return render(request, 'ebook/tab/tab_download_ebook.html', variables)
        elif paging_hot:
            variables = {'hot_ebook_list':hot_ebook_list_page, 'show_pagination': True}
            return render(request, 'ebook/tab/tab_hot_ebook.html', variables)
    
    variables = {'show_pagination': True, 'all_ebook_list':all_ebook_list_page, 'new_ebook_list':new_ebook_list_page,'most_downloaded_ebook_list':most_downloaded_ebook_list_page,'hot_ebook_list':hot_ebook_list_page}
    return render(request, 'ebook/tab/tab_home.html', variables)

def get_ebooks_by_author(request, author, ebook_id):
    q = Q(author = author) & ~Q(id = ebook_id)  & Q(isActive = True)
    ebook_list = Ebook.objects.filter(q)[:5]
    return ebook_list
    
@never_cache
def detail_ebook_page(request):
    ebook_id = request.GET.get('ebook_id')
    ebook = Ebook.objects.get(id=ebook_id)
    
    ebook.view_count += 1
    
    ebook.save()
    
    try:
        comment_list = CommentEbook.objects.filter(ebook=ebook).order_by("-id")
    except:
        comment_list = ""
    form = CaptchaForm()
    
    paginator = Paginator(comment_list, COMMENTS_PER_PAGE)
    try:
        page = int(request.GET.get('page', '1'))
    except ValueError:
        page = 1
    try:
        comments_page = paginator.page(page)
    except (EmptyPage, InvalidPage):
        comments_page = paginator.page(paginator.num_pages)
    
    feedbackForm = FeedbackForm()
    ajax = request.GET.get('ajax')
    
    #for i in range(paginator.num_pages):
        
    
    the_same_ebook_list = get_the_same_ebooks(request, ebook)
    the_same_author_ebook_list = get_ebooks_by_author(request, ebook.author, ebook.id)
    
    try:
        userpoint, create = UserPoint.objects.get_or_create(user=request.user)
    except:
        userpoint = ""
    
    try:
        user_like, create = UserLikeEbook.objects.get_or_create(ebook=ebook, user=request.user)
    except:
        user_like = ""
    if ajax:
        variables = {'user_like': user_like, 'ebook':ebook, 'ebook_id': ebook_id, 'formCaptcha': form, 'comment_list': comments_page, 'show_pagination': True, 'feedbackForm': feedbackForm}
        return render(request, 'ebook/comment/comment_list.html', variables)
    else:
        variables = {'userpoint':userpoint,'user_like': user_like,'ebook_id': ebook_id,'the_same_ebook_list':the_same_ebook_list,'the_same_author_ebook_list':the_same_author_ebook_list, 'ebook':ebook, 'formCaptcha': form, 'comment_list': comments_page, 'show_pagination': True, 'feedbackForm': feedbackForm}
        return render(request, 'ebook/detail_ebook.html', variables)
  
def update_like_count_ebook(request, ebook_id):
    if request.method == 'POST':
        like_post = request.POST.get('like')
        like = False
        if like_post == "1":
            like = True
            
        ebook = Ebook.objects.get(id=ebook_id)

        user_like, create = UserLikeEbook.objects.get_or_create(ebook=ebook, user=request.user)
        
        user_like.like = like
        
        user_like.save()
        
        if like:
            ebook.like_count += 1
        else:
            ebook.like_count -= 1
       
        ebook.save()
       
    return HttpResponse('complete')
    
@never_cache
@csrf_exempt
@login_required
def rating_ebook(request):
    if request.method == 'POST':
        ebook_id = request.POST.get('ebook_id')
        score = request.POST.get('score')
        ebook = Ebook.objects.get(id=ebook_id)
        user_rating, create = UserRatingEbook.objects.get_or_create(ebook=ebook, user=request.user)
        
        old_rating_count = ebook.rating_count
        if user_rating.rating_score == 0.0:
            ebook.rating_count = old_rating_count + 1
            sum_score = ebook.rating_avgScore*old_rating_count + float(score)
            ebook.rating_avgScore = sum_score/ebook.rating_count
        else:
            sum_score = ebook.rating_avgScore*old_rating_count + float(score) - user_rating.rating_score
            ebook.rating_avgScore = sum_score/ebook.rating_count
            
        user_rating.rating_time = user_rating.rating_time + 1
        user_rating.rating_score = float(score)
        user_rating.save()
        ebook.save()
        variables = RequestContext(request)
        return render(request, 'ebook/average_rating.html', variables)
    elif request.GET.get('ajax'):
        ebook_id = request.GET.get('ebook_id')
        ebook = Ebook.objects.get(id=ebook_id)
        variables = {'ebook':ebook}
        return render(request, 'ebook/average_rating.html', variables)    
    
# @never_cache
# def tag_ebook_page(request, tag_name):
#     tag = get_object_or_404(TagEbook, name=tag_name)
#     ebooks = tag.ebook_set.filter(isActive=True).order_by('-id')
    
#     paginator = Paginator(ebooks, EBOOKS_TAG_PER_PAGE)
#     try:
#         page = int(request.GET.get('page', '1'))
#     except ValueError:
#         page = 1
#     try:
#         ebooks_page = paginator.page(page)
#     except (EmptyPage, InvalidPage):
#         ebooks_page = paginator.page(paginator.num_pages)
    
#     variables = {
#                 'ebooks':   ebooks_page,
#                 'tag_name': tag_name,
#                 'show_tags': True,
#                 'show_user': True,
#                 'show_pagination': True                         
#                 }
#     ajax = request.GET.get('ajax')

#     if ajax:
#         return render(request, 'app/tag_ebook.html', variables)
#     return render(request, 'ebook/tag_ebook_page.html', variables)		
@never_cache
def tag_ebook_page(request, tag_name):
    # Lấy tag từ bảng Tag với category là 'ebook'
    tag = get_object_or_404(Tag, name=tag_name, category='ebook')
    # Lấy các ebook có liên kết với tag này, lọc isActive=True, sắp xếp giảm dần theo id
    ebooks = tag.ebook_set.filter(isActive=True).order_by('-id')

    paginator = Paginator(ebooks, EBOOKS_TAG_PER_PAGE)
    try:
        page = int(request.GET.get('page', '1'))
    except ValueError:
        page = 1

    try:
        ebooks_page = paginator.page(page)
    except (EmptyPage, InvalidPage):
        ebooks_page = paginator.page(paginator.num_pages)

    variables = {
        'ebooks': ebooks_page,
        'tag_name': tag_name,
        'show_tags': True,
        'show_user': True,
        'show_pagination': True,
    }
    ajax = request.GET.get('ajax')

    if ajax:
        return render(request, 'app/tag_ebook.html', variables)
    return render(request, 'ebook/tag_ebook_page.html', variables)

@never_cache
@login_required 
def ebook_save_page(request):
    ajax = request.GET.get('ajax')
    
    if request.method == 'POST':
        formSaveEbook = EbookSaveForm(request.POST, request.FILES)
        if formSaveEbook.is_valid():
            if request.GET.get('ebook_id'):
                ebook_id = request.GET.get('ebook_id')
            else:
                ebook_id = -1

            ebook = _ebook_save(request,formSaveEbook, ebook_id)

                
            try:
                formSaveEbook.handle_uploaded_file(request.FILES['image'])
            except:
                pass
            formCaptcha = CaptchaForm()
            variables = {
                                                     'ebook': ebook,
                                                     'show_tags': True,
                                                     'show_edit': True,
                                                     'formCaptcha': formCaptcha
                                                     }
            user_point, create = UserPoint.objects.get_or_create(user=request.user)
            user_point.point = user_point.point + 1
            user_point.save()
            
            if ajax:
                #return HttpResponse('failure')
                return render(request, 'ebook/ebook_review.html', variables)
            else:
                return render(request, 'ebook/submit_ebook_done.html', variables)
                
        elif ajax:
            return HttpResponse('failure')
        
    elif request.GET.get('ebook_id'):
        ebook_id = request.GET.get('ebook_id')
        link=''
        name = ''
        tags = ''
        newest_episode = ''
        description=''
        capicity = 0  
        point = 0.0
        try:
            ebook = Ebook.objects.get(id=ebook_id)
            category = ebook.category
            name = ebook.name
            author = ebook.author
            link = ebook.link
            request.FILES['image']=ebook.image
            image = ebook.image
            tags = '|'.join(tag.name for tag in ebook.tags.all())  
            publish_date = ebook.publish_date
            newest_episode = ebook.newest_episode
            description=ebook.description
            capicity = ebook.capicity
            point = ebook.point

        except ObjectDoesNotExist:
            pass
        formSaveEbook = EbookSaveForm({
                                 'link': link,
                                 'name': name,
                                 'tags': tags,
                                 'author': author,
                                 'image': image,
                                 'category': category.id,
                                 'publish_date':publish_date,
                                 'newest_episode':newest_episode,
                                 'description':description,
                                 'capicity':capicity,
                                 'point': point
                                 }, {'image': image})
        #form.image = image
    else:
        formSaveEbook = EbookSaveForm()
    formCaptcha = CaptchaForm()    
    variables = {'formSaveEbook': formSaveEbook,'ebook_id':ebook_id, 'formCaptcha': formCaptcha}
    
    if ajax:
        return render(request, 'ebook/ebook_save_form.html', variables)
    else:
        return render(request, 'ebook/ebook_save.html', variables)
  
# def _ebook_save(request, form, ebook_id):
  
#     category = CategoryEbook.objects.get(id=int(form.data['category']))
    
#     if ebook_id == -1:
#         ebook =  Ebook.objects.create(category=category, post_by=request.user)
#     else:
#         ebook = Ebook.objects.get(id=ebook_id)
#         ebook.tags = ""

#     ebook.category = category
#     #update  title.
#     ebook.name = form.cleaned_data['name']
#     ebook.author = form.cleaned_data['author']
    
#     #if the s is being update, clear old tag list.

#     #create new tag list
#     tag_names = form.cleaned_data['tags'].split('|')
#     for tag_name in tag_names:
#         if tag_name == "" or tag_name == " ":
#             tag, dummy = TagEbook.objects.get_or_create(name=category.name)
#         else:
#             tag, dummy = TagEbook.objects.get_or_create(name=tag_name)
#         ebook.tags.add(tag)
        
#     ebook.link = form.cleaned_data['link']
#     if form.cleaned_data['image']:
#         ebook.image = form.cleaned_data['image']
#     ebook.publish_date = form.cleaned_data['publish_date']
#     ebook.newest_episode = form.cleaned_data['newest_episode']
#     ebook.description = form.cleaned_data['description']
#     ebook.capicity = form.cleaned_data['capicity']
#     ebook.point = form.cleaned_data['point']
#     if ebook.point is None:
#         ebook.point = 0
#     #save  to database
#     ebook.save()
#     return ebook

# @cache_page(60 * 15)  
# def tag_ebook_cloud_page(request):
#     tags = TagEbook.objects.order_by('name')
    
#     for tag in tags:
#         tag.weight = Ebook.objects.filter(tags=tag, isActive=True).count()
        
#     variables = {'tags': tags}
#     return render(request, 'ebook/tag_ebook_cloud_page.html', variables)
def _ebook_save(request, form, ebook_id):
    category = CategoryEbook.objects.get(id=int(form.data['category']))

    if ebook_id == -1:
        ebook = Ebook.objects.create(category=category, post_by=request.user)
    else:
        ebook = Ebook.objects.get(id=ebook_id)
        # Xóa hết tags cũ trước khi add tag mới
        ebook.tags.clear()

    ebook.category = category
    ebook.name = form.cleaned_data['name']
    ebook.author = form.cleaned_data['author']

    tag_names = form.cleaned_data['tags'].split('|')
    for tag_name in tag_names:
        tag_name = tag_name.strip()
        if not tag_name:
            tag_name = category.name  # fallback nếu tag rỗng
        tag, created = Tag.objects.get_or_create(name=tag_name, category='ebook')
        ebook.tags.add(tag)

    ebook.link = form.cleaned_data['link']

    if form.cleaned_data['image']:
        ebook.image = form.cleaned_data['image']

    ebook.publish_date = form.cleaned_data['publish_date']
    ebook.newest_episode = form.cleaned_data['newest_episode']
    ebook.description = form.cleaned_data.get('description', '') or ''
    ebook.capicity = form.cleaned_data['capicity']

    ebook.point = form.cleaned_data.get('point') or 0

    ebook.save()
    return ebook


@cache_page(60 * 15)
def tag_ebook_cloud_page(request):
    tags = Tag.objects.filter(category='ebook').order_by('name')

    for tag in tags:
        tag.weight = Ebook.objects.filter(tags=tag, isActive=True).count()

    variables = {'tags': tags}
    return render(request, 'ebook/tag_ebook_cloud_page.html', variables)
	
@never_cache
def addCommentEbook(request):
    if request.method == 'POST':
        ebook_id = request.POST.get('ebook_id')
        ebook = Ebook.objects.get(id=ebook_id)
        comment = request.POST.get('comment')
        
        form = CaptchaForm(request.POST)

        # Validate the form: the captcha field will automatically
        # check the input
        if form.is_valid():
            user_rating, create = UserRatingEbook.objects.get_or_create(ebook=ebook, user=request.user)
            comment_ob = CommentEbook.objects.create(ebook=ebook, user=request.user, comment=comment, user_rating=user_rating)
            comment_ob.save()
            comment_list = CommentEbook.objects.filter(ebook=ebook).order_by('-date')
            
            paginator = Paginator(comment_list, COMMENTS_PER_PAGE)
            try:
                page = int(request.GET.get('page', '1'))
            except ValueError:
                page = 1
            try:
                comments_page = paginator.page(page)
            except (EmptyPage, InvalidPage):
                comments_page = paginator.page(paginator.num_pages)
            
            variables = {'comment_list': comments_page, 'show_pagination': True, 'ebook_id':ebook_id}
            return render(request, 'ebook/comment/comment_list.html', variables)
        else:
            return HttpResponse(-1)

@never_cache
def addFeedbackEbook(request):
    if request.method == 'POST':
        ebook_id = request.POST.get('ebook_id')
        ebook = Ebook.objects.get(id=ebook_id)
        
        captchaForm = CaptchaForm(request.POST)

        if captchaForm.is_valid():
            feedbackForm = FeedbackForm(request.POST)
            feedbackEbook = FeedbackEbook(
                    ebook = ebook,
                    user = request.user,
                    name = feedbackForm.data['name'],
                    email = feedbackForm.data['email'],
                    content = feedbackForm.data['content'],
                    isProccessed = False
                    )
            
            try:
                feedbackEbook.send()
            except:
                return HttpResponse(0)
            
            feedbackEbook.save()
            return HttpResponse(1)
        else:
            return HttpResponse(-1)

def increase_download_count_ebook(request, ebook_id):
    ebook = Ebook.objects.get(id=ebook_id)
    ebook.downloadnum += 1
    ebook.save()    
    return HttpResponse(1)

def get_the_same_ebooks(request, ebook):
    q = Q()
    for tag in ebook.tags.all():
        q = q | Q(tags__in=[tag]) & ~Q(id = ebook.id) & ~Q(author=ebook.author) & Q(isActive = True)
    same_ebook_list = Ebook.objects.filter(q)[:5]
    return same_ebook_list

def get_user_like_ebook(request):
    if request.method == 'POST':
        ebook_id = request.POST.get('ebook_id')
        ebook = Ebook.objects.get(id=ebook_id)
        
        try:
            user_like, create = UserLikeEbook.objects.get_or_create(ebook=ebook, user=request.user)
        except:
            user_like = ""
            
        variables = {'user_like': user_like}
        return render(request, 'ebook/user/like_user.html', variables)


#Comic---------------------------------------------------------------------

# @never_cache   
# def get_comic_page(request):
#     comic = Comic()
#     tags = TagComic.objects.order_by('name')

#     for tag in tags:
#         tag.weight = Comic.objects.filter(tags=tag, isActive=True).count()

#     formCaptcha = CaptchaForm()

#     try:
#         category_list = CategoryComic.objects.all()
#         all_comic_list = comic.get_all_comic_list()
#         new_comic_list = comic.get_new_comic_list()
#         most_downloaded_comic_list = comic.get_most_downloaded_comic_list()
#         hot_comic_list = comic.get_hot_comic_list()
#     except:
#         category_list = ""
#         all_comic_list = ""
#         new_comic_list = ""
#         most_downloaded_comic_list = ""
#         hot_comic_list = ""

#     all_comic_list_paginator = Paginator(all_comic_list, COMICS_PER_PAGE)
#     new_comic_list_paginator = Paginator(new_comic_list, COMICS_PER_PAGE)
#     most_downloaded_comic_list_paginator = Paginator(most_downloaded_comic_list, COMICS_PER_PAGE)
#     hot_comic_list_paginator = Paginator(hot_comic_list, COMICS_PER_PAGE)

#     paging_all = True
#     paging_new = True
#     paging_download = True
#     paging_hot = True

#     if request.GET.get('page_all'):
#         page_all = int(request.GET.get('page_all', '1'))
#     else:
#         page_all = 1
#         paging_all = False

#     if request.GET.get('page_new'):
#         page_new = int(request.GET.get('page_new', '1'))
#     else:
#         page_new = 1
#         paging_new = False

#     if request.GET.get('page_download'):
#         page_download = int(request.GET.get('page_download', '1'))
#     else:
#         page_download = 1
#         paging_download = False

#     if request.GET.get('page_hot'):
#         page_hot = int(request.GET.get('page_hot', '1'))
#     else:
#         page_hot = 1
#         paging_hot = False

#     try:
#         all_comic_list_page = all_comic_list_paginator.page(page_all)
#     except (EmptyPage, InvalidPage):
#         all_comic_list_page = all_comic_list_paginator.page(all_comic_list_paginator.num_pages)
#     try:
#         new_comic_list_page = new_comic_list_paginator.page(page_new)
#     except (EmptyPage, InvalidPage):
#         new_comic_list_page = new_comic_list_paginator.page(new_comic_list_paginator.num_pages)
#     try:
#         most_downloaded_comic_list_page = most_downloaded_comic_list_paginator.page(page_download)
#     except (EmptyPage, InvalidPage):
#         most_downloaded_comic_list_page = most_downloaded_comic_list_paginator.page(most_downloaded_comic_list_paginator.num_pages)
#     try:
#         hot_comic_list_page = hot_comic_list_paginator.page(page_hot)
#     except (EmptyPage, InvalidPage):
#         hot_comic_list_page = hot_comic_list_paginator.page(hot_comic_list_paginator.num_pages)

#     ajax = request.GET.get('ajax')

#     if ajax:
#         if paging_all:
#             variables = {'all_comic_list': all_comic_list_page, 'show_pagination': True}
#             return render(request, 'comic/tab/tab_all_comic.html', variables)
#         elif paging_new:
#             variables = {'new_comic_list': new_comic_list_page, 'show_pagination': True}
#             return render(request, 'comic/tab/tab_new_comic.html', variables)
#         elif paging_download:
#             variables = {'most_downloaded_comic_list': most_downloaded_comic_list_page, 'show_pagination': True}
#             return render(request, 'comic/tab/tab_download_comic.html', variables)
#         elif paging_hot:
#             variables = {'hot_comic_list': hot_comic_list_page, 'show_pagination': True}
#             return render(request, 'comic/tab/tab_hot_comic.html', variables)

#     variables = {
#         'show_pagination': True,
#         'all_comic_list': all_comic_list_page,
#         'new_comic_list': new_comic_list_page,
#         'most_downloaded_comic_list': most_downloaded_comic_list_page,
#         'hot_comic_list': hot_comic_list_page,
#         'tags': tags,
#         'category_list': category_list,
#         'formCaptcha': formCaptcha
#     }
#     return render(request, 'comic/comic_page.html', variables)
@never_cache   
def get_comic_page(request):
    comic = Comic()
    # Lấy tag chung, filter theo category 'comic'
    tags = Tag.objects.filter(category='comic').order_by('name')

    for tag in tags:
        tag.weight = Comic.objects.filter(tags=tag, isActive=True).count()

    formCaptcha = CaptchaForm()

    try:
        category_list = CategoryComic.objects.all()
        all_comic_list = comic.get_all_comic_list()
        new_comic_list = comic.get_new_comic_list()
        most_downloaded_comic_list = comic.get_most_downloaded_comic_list()
        hot_comic_list = comic.get_hot_comic_list()
    except:
        category_list = ""
        all_comic_list = ""
        new_comic_list = ""
        most_downloaded_comic_list = ""
        hot_comic_list = ""

    all_comic_list_paginator = Paginator(all_comic_list, COMICS_PER_PAGE)
    new_comic_list_paginator = Paginator(new_comic_list, COMICS_PER_PAGE)
    most_downloaded_comic_list_paginator = Paginator(most_downloaded_comic_list, COMICS_PER_PAGE)
    hot_comic_list_paginator = Paginator(hot_comic_list, COMICS_PER_PAGE)

    paging_all = True
    paging_new = True
    paging_download = True
    paging_hot = True

    if request.GET.get('page_all'):
        page_all = int(request.GET.get('page_all', '1'))
    else:
        page_all = 1
        paging_all = False

    if request.GET.get('page_new'):
        page_new = int(request.GET.get('page_new', '1'))
    else:
        page_new = 1
        paging_new = False

    if request.GET.get('page_download'):
        page_download = int(request.GET.get('page_download', '1'))
    else:
        page_download = 1
        paging_download = False

    if request.GET.get('page_hot'):
        page_hot = int(request.GET.get('page_hot', '1'))
    else:
        page_hot = 1
        paging_hot = False

    try:
        all_comic_list_page = all_comic_list_paginator.page(page_all)
    except (EmptyPage, InvalidPage):
        all_comic_list_page = all_comic_list_paginator.page(all_comic_list_paginator.num_pages)
    try:
        new_comic_list_page = new_comic_list_paginator.page(page_new)
    except (EmptyPage, InvalidPage):
        new_comic_list_page = new_comic_list_paginator.page(new_comic_list_paginator.num_pages)
    try:
        most_downloaded_comic_list_page = most_downloaded_comic_list_paginator.page(page_download)
    except (EmptyPage, InvalidPage):
        most_downloaded_comic_list_page = most_downloaded_comic_list_paginator.page(most_downloaded_comic_list_paginator.num_pages)
    try:
        hot_comic_list_page = hot_comic_list_paginator.page(page_hot)
    except (EmptyPage, InvalidPage):
        hot_comic_list_page = hot_comic_list_paginator.page(hot_comic_list_paginator.num_pages)

    ajax = request.GET.get('ajax')

    if ajax:
        if paging_all:
            variables = {'all_comic_list': all_comic_list_page, 'show_pagination': True}
            return render(request, 'comic/tab/tab_all_comic.html', variables)
        elif paging_new:
            variables = {'new_comic_list': new_comic_list_page, 'show_pagination': True}
            return render(request, 'comic/tab/tab_new_comic.html', variables)
        elif paging_download:
            variables = {'most_downloaded_comic_list': most_downloaded_comic_list_page, 'show_pagination': True}
            return render(request, 'comic/tab/tab_download_comic.html', variables)
        elif paging_hot:
            variables = {'hot_comic_list': hot_comic_list_page, 'show_pagination': True}
            return render(request, 'comic/tab/tab_hot_comic.html', variables)

    variables = {
        'show_pagination': True,
        'all_comic_list': all_comic_list_page,
        'new_comic_list': new_comic_list_page,
        'most_downloaded_comic_list': most_downloaded_comic_list_page,
        'hot_comic_list': hot_comic_list_page,
        'tags': tags,
        'category_list': category_list,
        'formCaptcha': formCaptcha
    }
    return render(request, 'comic/comic_page.html', variables)

def get_comics_by_category(request, categoryId):
    
    category = CategoryComic.objects.get(id=categoryId)
    
    all_comic_list = category.get_all_comic_list()
    new_comic_list = category.get_new_comic_list()
    most_downloaded_comic_list = category.get_most_downloaded_comic_list()
    hot_comic_list = category.get_hot_comic_list()
    
    all_comic_list_paginator = Paginator(all_comic_list, COMICS_PER_PAGE)
    new_comic_list_paginator = Paginator(new_comic_list, COMICS_PER_PAGE)
    most_downloaded_comic_list_paginator = Paginator(most_downloaded_comic_list, COMICS_PER_PAGE)
    hot_comic_list_paginator = Paginator(hot_comic_list, COMICS_PER_PAGE)
    
    paging_all = True
    paging_new = True
    paging_download = True
    paging_hot = True
    
    if request.GET.get('page_all'):
        page_all = int(request.GET.get('page_all', '1'))
    else:
        page_all = 1
        paging_all = False

    if request.GET.get('page_new'):
        page_new = int(request.GET.get('page_new', '1'))
    else:
        page_new = 1
        paging_new = False
        
    if request.GET.get('page_download'):
        page_download = int(request.GET.get('page_download', '1'))
    else:
        page_download = 1
        paging_download = False
        
    if request.GET.get('page_hot'):
        page_hot = int(request.GET.get('page_hot', '1'))
    else:
        page_hot = 1
        paging_hot = False
        
    try:
        all_comic_list_page = all_comic_list_paginator.page(page_all)
    except (EmptyPage, InvalidPage):
        all_comic_list_page = all_comic_list_paginator.page(all_comic_list_paginator.num_pages) 
    try:
        new_comic_list_page = new_comic_list_paginator.page(page_new)
    except (EmptyPage, InvalidPage):
        new_comic_list_page = new_comic_list_paginator.page(new_comic_list_paginator.num_pages)
    try:
        most_downloaded_comic_list_page = most_downloaded_comic_list_paginator.page(page_download)
    except (EmptyPage, InvalidPage):
        most_downloaded_comic_list_page = most_downloaded_comic_list_paginator.page(most_downloaded_comic_list_paginator.num_pages)
    try:
        hot_comic_list_page = hot_comic_list_paginator.page(page_hot)
    except (EmptyPage, InvalidPage):   
        hot_comic_list_page = hot_comic_list_paginator.page(hot_comic_list_paginator.num_pages)
    
    ajax = request.GET.get('ajax')
       
    if ajax:
        if paging_all:
            variables = {'all_comic_list':all_comic_list_page, 'show_pagination': True}
            return render(request, 'comic/tab/tab_all_comic.html', variables)
        elif paging_new:
            variables = {'new_comic_list':new_comic_list_page, 'show_pagination': True}
            return render(request, 'comic/tab/tab_new_comic.html', variables)
        elif paging_download:
            variables = {'most_downloaded_comic_list':most_downloaded_comic_list_page, 'show_pagination': True}
            return render(request, 'comic/tab/tab_download_comic.html', variables)
        elif paging_hot:
            variables = {'hot_comic_list':hot_comic_list_page, 'show_pagination': True}
            return render(request, 'comic/tab/tab_hot_comic.html', variables)
    
    variables = {'show_pagination': True, 'all_comic_list':all_comic_list_page, 'new_comic_list':new_comic_list_page,'most_downloaded_comic_list':most_downloaded_comic_list_page,'hot_comic_list':hot_comic_list_page}
    return render(request, 'comic/tab/tab_home.html', variables)

def get_comics_by_author(request, author, comic_id):
    q = Q(author = author) & ~Q(id = comic_id)  & Q(isActive = True)
    comic_list = Comic.objects.filter(q)[:5]
    return comic_list
    
@never_cache
def detail_comic_page(request):
    comic_id = request.GET.get('comic_id')
    comic = Comic.objects.get(id=comic_id)
    
    comic.view_count += 1
    
    comic.save()
    
    try:
        comment_list = CommentComic.objects.filter(comic=comic).order_by("-id")
    except:
        comment_list = ""
    form = CaptchaForm()
    
    paginator = Paginator(comment_list, COMMENTS_PER_PAGE)
    try:
        page = int(request.GET.get('page', '1'))
    except ValueError:
        page = 1
    try:
        comments_page = paginator.page(page)
    except (EmptyPage, InvalidPage):
        comments_page = paginator.page(paginator.num_pages)
    
    feedbackForm = FeedbackForm()
    ajax = request.GET.get('ajax')
    
    #for i in range(paginator.num_pages):
        
    
    the_same_comic_list = get_the_same_comics(request, comic)
    the_same_author_comic_list = get_comics_by_author(request, comic.author, comic.id)
    
    try:
        userpoint, create = UserPoint.objects.get_or_create(user=request.user)
    except:
        userpoint = ""
    
    try:
        user_like, create = UserLikeComic.objects.get_or_create(comic=comic, user=request.user)
    except:
        user_like = ""
    if ajax:
        variables = {'user_like': user_like, 'comic':comic, 'comic_id': comic_id, 'formCaptcha': form, 'comment_list': comments_page, 'show_pagination': True, 'feedbackForm': feedbackForm}
        return render(request, 'comic/comment/comment_list.html', variables)
    else:
        variables = {'userpoint':userpoint, 'user_like': user_like, 'comic_id': comic_id, 'the_same_comic_list':the_same_comic_list,'the_same_author_comic_list':the_same_author_comic_list, 'comic':comic, 'formCaptcha': form, 'comment_list': comments_page, 'show_pagination': True, 'feedbackForm': feedbackForm}
        return render(request, 'comic/detail_comic.html', variables)
  
def update_like_count_comic(request, comic_id):
    if request.method == 'POST':
        like_post = request.POST.get('like')
        like = False
        if like_post == "1":
            like = True
            
        comic = Comic.objects.get(id=comic_id)

        user_like, create = UserLikeComic.objects.get_or_create(comic=comic, user=request.user)
        
        user_like.like = like
        
        user_like.save()
        
        if like:
            comic.like_count += 1
        else:
            comic.like_count -= 1
       
        comic.save()
       
    return HttpResponse('complete')
    
@never_cache
@csrf_exempt
@login_required
def rating_comic(request):
    if request.method == 'POST':
        comic_id = request.POST.get('comic_id')
        score = request.POST.get('score')
        comic = Comic.objects.get(id=comic_id)
        user_rating, create = UserRatingComic.objects.get_or_create(comic=comic, user=request.user)
        
        old_rating_count = comic.rating_count
        if user_rating.rating_score == 0.0:
            comic.rating_count = old_rating_count + 1
            sum_score = comic.rating_avgScore*old_rating_count + float(score)
            comic.rating_avgScore = sum_score/comic.rating_count
        else:
            sum_score = comic.rating_avgScore*old_rating_count + float(score) - user_rating.rating_score
            comic.rating_avgScore = sum_score/comic.rating_count
            
        user_rating.rating_time = user_rating.rating_time + 1
        user_rating.rating_score = float(score)
        user_rating.save()
        comic.save()
        variables = RequestContext(request)
        return render(request, 'comic/average_rating.html', variables)
    elif request.GET.get('ajax'):
        comic_id = request.GET.get('comic_id')
        comic = Comic.objects.get(id=comic_id)
        variables = {'comic':comic}
        return render(request, 'comic/average_rating.html', variables)   
     
# @never_cache
# def tag_comic_page(request, tag_name):
#     tag = get_object_or_404(TagComic, name=tag_name)
#     comics = tag.comic_set.filter(isActive=True).order_by('-id')
    
#     paginator = Paginator(comics, COMICS_TAG_PER_PAGE)
#     try:
#         page = int(request.GET.get('page', '1'))
#     except ValueError:
#         page = 1
#     try:
#         comics_page = paginator.page(page)
#     except (EmptyPage, InvalidPage):
#         comics_page = paginator.page(paginator.num_pages)
    
#     variables = {
#                 'comics':   comics_page,
#                 'tag_name': tag_name,
#                 'show_tags': True,
#                 'show_user': True,
#                 'show_pagination': True                       
#                 }
#     ajax = request.GET.get('ajax')

#     if ajax:
#         return render(request, 'app/tag_comic.html', variables)
#     return render(request, 'comic/tag_comic_page.html', variables)	
@never_cache
def tag_comic_page(request, tag_name):
    # Lấy tag chung, filter category='comic'
    tag = get_object_or_404(Tag, name=tag_name, category='comic')
    comics = tag.comic_set.filter(isActive=True).order_by('-id')

    paginator = Paginator(comics, COMICS_TAG_PER_PAGE)
    try:
        page = int(request.GET.get('page', '1'))
    except ValueError:
        page = 1

    try:
        comics_page = paginator.page(page)
    except (EmptyPage, InvalidPage):
        comics_page = paginator.page(paginator.num_pages)

    variables = {
        'comics': comics_page,
        'tag_name': tag_name,
        'show_tags': True,
        'show_user': True,
        'show_pagination': True
    }
    ajax = request.GET.get('ajax')

    if ajax:
        return render(request, 'app/tag_comic.html', variables)
    return render(request, 'comic/tag_comic_page.html', variables)
		
@never_cache
@login_required 
def comic_save_page(request):
    ajax = request.GET.get('ajax')
    
    if request.method == 'POST':
        
        
        formSaveComic = ComicSaveForm(request.POST, request.FILES)
        if formSaveComic.is_valid():
            if request.GET.get('comic_id'):
                comic_id = request.GET.get('comic_id')
            else:
                comic_id = -1

            comic = _comic_save(request,formSaveComic, comic_id)

                
            try:
                formSaveComic.handle_uploaded_file(request.FILES['image'])
            except:
                pass
            formCaptcha = CaptchaForm()
            variables = {
                                                     'comic': comic,
                                                     'show_tags': True,
                                                     'show_edit': True,
                                                     'formCaptcha': formCaptcha
                                                     }
            user_point, create = UserPoint.objects.get_or_create(user=request.user)
            user_point.point = user_point.point + 1
            user_point.save()
            
            if ajax:
                #return HttpResponse('failure')
                return render(request, 'comic/comic_review.html', variables)
            else:
                return render(request, 'comic/submit_comic_done.html', variables)
                
        elif ajax:
            return HttpResponse('failure')
        
    elif request.GET.get('comic_id'):
        comic_id = request.GET.get('comic_id')
        link=''
        name = ''
        tags = ''
        newest_episode = ''
        description=''
        capicity = 0  
        point = 0
        try:
            comic = Comic.objects.get(id=comic_id)
            category = comic.category
            name = comic.name
            author = comic.author
            link = comic.link
            request.FILES['image']=comic.image
            image = comic.image
            tags = '|'.join(tag.name for tag in comic.tags.all())  
            publish_date = comic.publish_date
            newest_episode = comic.newest_episode
            description=comic.description
            capicity = comic.capicity
            point = comic.point

        except ObjectDoesNotExist:
            pass
        formSaveComic = ComicSaveForm({
                                 'link': link,
                                 'name': name,
                                 'tags': tags,
                                 'author': author,
                                 'image': image,
                                 'category': category.id,
                                 'publish_date':publish_date,
                                 'newest_episode':newest_episode,
                                 'description':description,
                                 'capicity':capicity,
                                 'point': point
                                 }, {'image': image})
        #form.image = image
    else:
        formSaveComic = ComicSaveForm()
    formCaptcha = CaptchaForm()    
    variables = {'formSaveComic': formSaveComic,'comic_id':comic_id, 'formCaptcha': formCaptcha}
    
    if ajax:
        return render(request, 'comic/comic_save_form.html', variables)
    else:
        return render(request, 'comic/comic_save.html', variables)
  
# def _comic_save(request, form, comic_id):
  
#     category = CategoryComic.objects.get(id=int(form.data['category']))
    
#     if comic_id == -1:
#         comic =  Comic.objects.create(category=category, post_by=request.user)
#     else:
#         comic = Comic.objects.get(id=comic_id)
#         comic.tags = ""

#     comic.category = category
#     #update  title.
#     comic.name = form.cleaned_data['name']
#     comic.author = form.cleaned_data['author']
    
#     tag_names = form.cleaned_data['tags'].split('|')
#     for tag_name in tag_names:
#         if tag_name == "" or tag_name == " ":
#             tag, dummy = TagComic.objects.get_or_create(name=category.name)
#         else:
#             tag, dummy = TagComic.objects.get_or_create(name=tag_name)
#         comic.tags.add(tag)
  
#     comic.link = form.cleaned_data['link']
#     if form.cleaned_data['image']:
#         comic.image = form.cleaned_data['image']
#     comic.publish_date = form.cleaned_data['publish_date']
#     comic.newest_episode = form.cleaned_data['newest_episode']
#     comic.description = form.cleaned_data['description']
#     comic.capicity = form.cleaned_data['capicity']
#     comic.point = form.cleaned_data['point']
#     if comic.point is None:
#         comic.point = 0
#     #save  to database
#     comic.save()
#     return comic

# @cache_page(60 * 15)  
# def tag_comic_cloud_page(request):

#     tags = TagComic.objects.order_by('name')
        
#     # Calculate tag weights
#     for tag in tags:
#         tag.weight = Comic.objects.filter(tags=tag, isActive=True).count()
        
#     variables = {'tags': tags}
#     return render(request, 'comic/tag_comic_cloud_page.html', variables)

def _comic_save(request, form, comic_id):
    category = CategoryComic.objects.get(id=int(form.data['category']))
    
    if comic_id == -1:
        comic = Comic.objects.create(category=category, post_by=request.user)
    else:
        comic = Comic.objects.get(id=comic_id)
        comic.tags.clear()  # Xóa các tag cũ, nên dùng clear() thay vì gán rỗng string

    comic.category = category
    comic.name = form.cleaned_data['name']
    comic.author = form.cleaned_data['author']

    tag_names = form.cleaned_data['tags'].split('|')
    for tag_name in tag_names:
        if tag_name.strip() == "":
            tag, dummy = Tag.objects.get_or_create(name=category.name, category='comic')
        else:
            tag, dummy = Tag.objects.get_or_create(name=tag_name.strip(), category='comic')
        comic.tags.add(tag)

    comic.link = form.cleaned_data['link']
    if form.cleaned_data['image']:
        comic.image = form.cleaned_data['image']
    comic.publish_date = form.cleaned_data['publish_date']
    comic.newest_episode = form.cleaned_data['newest_episode']
    comic.description = form.cleaned_data['description']
    comic.capicity = form.cleaned_data['capicity']
    comic.point = form.cleaned_data['point'] or 0

    comic.save()
    return comic

@cache_page(60 * 15)  
def tag_comic_cloud_page(request):
    tags = Tag.objects.filter(category='comic').order_by('name')
    
    for tag in tags:
        tag.weight = Comic.objects.filter(tags=tag, isActive=True).count()
        
    variables = {'tags': tags}
    return render(request, 'comic/tag_comic_cloud_page.html', variables)
	
@never_cache
def addCommentComic(request):
    if request.method == 'POST':
        comic_id = request.POST.get('comic_id')
        comic = Comic.objects.get(id=comic_id)
        comment = request.POST.get('comment')
        
        form = CaptchaForm(request.POST)

        # Validate the form: the captcha field will automatically
        # check the input
        if form.is_valid():
            user_rating, create = UserRatingComic.objects.get_or_create(comic=comic, user=request.user)
            comment_ob = CommentComic.objects.create(comic=comic, user=request.user, comment=comment, user_rating=user_rating)
            comment_ob.save()
            comment_list = CommentComic.objects.filter(comic=comic).order_by('-date')
            
            paginator = Paginator(comment_list, COMMENTS_PER_PAGE)
            try:
                page = int(request.GET.get('page', '1'))
            except ValueError:
                page = 1
            try:
                comments_page = paginator.page(page)
            except (EmptyPage, InvalidPage):
                comments_page = paginator.page(paginator.num_pages)
            
            variables = {'comment_list': comments_page, 'show_pagination': True, 'comic_id':comic_id}
            return render(request, 'comic/comment/comment_list.html', variables)
        else:
            return HttpResponse(-1)

@never_cache
def addFeedbackComic(request):
    if request.method == 'POST':
        comic_id = request.POST.get('comic_id')
        comic = Comic.objects.get(id=comic_id)
        
        captchaForm = CaptchaForm(request.POST)

        if captchaForm.is_valid():
            feedbackForm = FeedbackForm(request.POST)
            feedbackComic = FeedbackComic(
                    comic = comic,
                    user = request.user,
                    name = feedbackForm.data['name'],
                    email = feedbackForm.data['email'],
                    content = feedbackForm.data['content'],
                    isProccessed = False
                    )
            
            try:
                feedbackComic.send()
            except:
                return HttpResponse(0)
            
            feedbackComic.save()
            return HttpResponse(1)
        else:
            return HttpResponse(-1)

def increase_download_count_comic(request, comic_id):
    comic = Comic.objects.get(id=comic_id)
    comic.downloadnum += 1
    comic.save()    
    return HttpResponse(1)

def get_the_same_comics(request, comic):
    q = Q()
    for tag in comic.tags.all():
        q = q | Q(tags__in=[tag]) & ~Q(id = comic.id) & ~Q(author=comic.author) & Q(isActive = True)
    same_comic_list = Comic.objects.filter(q)[:5]
    return same_comic_list

def get_user_like_comic(request):
    if request.method == 'POST':
        comic_id = request.POST.get('comic_id')
        comic = Comic.objects.get(id=comic_id)
        
        try:
            user_like, create = UserLikeComic.objects.get_or_create(comic=comic, user=request.user)
        except:
            user_like = ""
            
        variables = {'user_like': user_like, }
        return render(request, 'comic/user/like_user.html', variables)

@never_cache
def get_logout_after_message(request):
    """
    This view is used to display a message after the user logs out.
    It can be used to inform the user that they have successfully logged out.
    """
    message = _("Please log in again to continue or <a href='/apps/?m_id=m-apps' style='color: #9ecdf2; text-decoration: underline; font-weight: bold;'>return to the application page</a>.")

    return render(request, 'common/logout_after_message.html', {'message': message})
