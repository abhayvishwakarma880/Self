from django.contrib import admin

from general import models

from general.models import contactModel,loginModel

# Register your models here
admin.site.register(contactModel)
admin.site.register(loginModel)

