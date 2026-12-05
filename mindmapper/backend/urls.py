from django.urls import path
from django.conf.urls.static import static

from . import views

urlpatterns = [
    path("", views.redirect_home),
    path("home", views.index, name="index"), 
    path("load", views.load), 
    path("how-it-works", views.how_it_works),
    path("login", views.user_login, name="login"),

    #API
    path("api/auth/login/", views.authorise_login, name="authorise_login"),
    path("api/auth/logout/", views.user_logout, name="logout"),
    path("api/get_mindmap", views.get_mindmap)
]