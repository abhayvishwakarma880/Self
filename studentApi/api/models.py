from django.db import models

# Create your models here.
class Student(models.Model):
  id = models.AutoField(primary_key=True)
  name=models.CharField(max_length=100)
  roll=models.IntegerField()
  city=models.CharField(max_length=100)
  department=models.CharField(max_length=100)
  technology=models.CharField(max_length=100)
  gender=models.CharField(max_length=100)

class Lgmodel(models.Model):
  email = models.EmailField(max_length=100)
  password = models.CharField(max_length=100)