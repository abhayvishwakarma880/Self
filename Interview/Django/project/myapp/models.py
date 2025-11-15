from django.db import models

# Create your models here.
class Regtbl(models.Model):
  id = models.AutoField(primary_key=True)
  name = models.CharField(max_length=20)
  email = models.EmailField()
  passs = models.CharField()
  gender = models.CharField(max_length=20)
  course = models.CharField(max_length=20)
  Mobile = models.IntegerField()
  DOB = models.CharField(max_length=20)
  address = models.CharField(max_length=100)
  pincode = models.IntegerField()

  def __str__(self):
    return self.name