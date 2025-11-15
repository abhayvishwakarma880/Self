from django.contrib import admin
from .models import Student, Lgmodel
# Register your models here.
@admin.register(Student)
# admin.site.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ['id','name','roll','city','department','technology','gender']

admin.site.register(Lgmodel)