

# Create your models here.

from django.db import models


#create your model here.
class contactModel(models.Model):
    name=models.CharField(max_length=100)
    email=models.CharField(max_length=120)
    mobile=models.CharField(max_length=40)
    message=models.CharField(max_length=200)


class loginModel(models.Model):
    aid=models.CharField(max_length=120)
    passwd=models.CharField(max_length=50)
