from django.contrib import admin
from django.urls import path
from api import views
urlpatterns = [
    path('admin', admin.site.urls),
    path('stuinfo/<int:pk>/', views.student_details),
    path('stuinfo/', views.student_list),
    path('', views.loginn),
    path('index', views.index),
    path('regcode/', views.regcode),
    path('show/', views.show),
    path('logincode/', views.logincode),
    path('delete/<int:id>/', views.delete_student),
    path('showP/<int:id>/', views.showP),
    path('edit/<int:id>/', views.edit),
    path('editcode/', views.editcode),
]
