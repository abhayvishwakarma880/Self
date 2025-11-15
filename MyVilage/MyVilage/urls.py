"""
URL configuration for MyVilage project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from AdminZone.views import changeData
from general import views
from AdminZone import views as ad
from general.views import aboutVillage

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.inde),
    path('reg/',views.Registration),
    path('contact/',views.contact),
    path('logIn/',views.login),
    path('admin',ad.admin),
    path('photoGallery/',views.photoGallery),
    path('about/',aboutVillage),

    path('loginData/',views.loginData),
    path('contactData/',views.contactData),
    path('dash/',ad.dash),
    path('changePassword/',ad.changePassword),
    path('contentMgmt/',ad.contentMgmt),
    path('feedback/',ad.feedback),
    path('logOut/',ad.logOut),
    path('scheme/',ad.scheme),
    path('feedbackMgmt/',ad.feedbackMgmt),
    path('logoutData/',ad.logouteData),
    path('delData/<int:id>',ad.delData),
    path('changeData/',ad.changeData),
    path('forget/',views.forget),
    path('otp/',views.otp),
    path('newpass/',views.newpass),
    path('forgetData/',views.forgetData),
    path('otpData/',views.otpData),
]