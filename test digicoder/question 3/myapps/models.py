from django.db import models
from django.contrib.auth.hashers import make_password

class Student(models.Model):
    CATEGORY_CHOICES = [
        ('GEN', 'General'),
        ('OBC', 'OBC'),
        ('SC', 'SC'),
        ('ST', 'ST'),
    ]
    
    BRANCH_CHOICES = [
        ('CSE', 'Computer Science'),
        ('ECE', 'Electronics & Communication'),
        ('MECH', 'Mechanical'),
        ('CIVIL', 'Civil'),
    ]

    YEAR_CHOICES = [
        ('1', 'First Year'),
        ('2', 'Second Year'),
        ('3', 'Third Year'),
        ('4', 'Fourth Year'),
    ]

    name = models.CharField(max_length=100)
    dob = models.DateField()
    category = models.CharField(max_length=5, choices=CATEGORY_CHOICES)
    email = models.EmailField(unique=True)
    mobile = models.CharField(max_length=10)
    password = models.CharField(max_length=128)
    college = models.CharField(max_length=200)
    branch = models.CharField(max_length=5, choices=BRANCH_CHOICES)
    year = models.CharField(max_length=1, choices=YEAR_CHOICES)

    def save(self, *args, **kwargs):
        self.password = make_password(self.password)
        super().save(*args, **kwargs)