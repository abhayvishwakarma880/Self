from django.shortcuts import render,HttpResponse
import random
from django.template.context_processors import request
from general.models import *
from general.models import contactModel,loginModel
from django.core.mail import send_mail
from django.conf import settings
# Create your views here.
def inde(request):
    return render(request, 'inde.html')

def Home(request):
    return render(request, 'home.html')

def Registration(request):
    return render(request,'Registration.html')
def contact(request):
    return render(request,'contactUs.html')
def login(request):
    return render(request,'login.html')
def photoGallery(request):
    return render(request,'photoGallery.html')
def aboutVillage(request):
    return render(request,'aboutVillage.html')

def loginData(request):
 try:
    if request.method == "POST":
        adminid = request.POST['adminid']
        password = request.POST['Password']
        lg=loginModel.objects.get(aid=adminid)
        if(lg.aid==adminid and lg.passwd==password):
            request.session['aid']=adminid
            return HttpResponse("<script>alert('Login successfully');window.location.href='/dash/'</script>")
        else:
            return HttpResponse("<script><alert('invalid admin id or password'),window.location.href='/login/'</script>")
 except loginModel.DoesNotExist:
     return HttpResponse("<script>alert('Login successfully');window.location.href='/login/'</script>")

def contactData(request):
    if request.method == "POST":
        name = request.POST['name']
        email = request.POST['email']
        mobile = request.POST['mobile']
        message = request.POST['message']
        data=contactModel(name=name,email=email,mobile=mobile,message=message)
        data.save()
        send_mail(subject='Contact for submitted',
                  message="Thank for contact.",
                  from_email=settings.EMAIL_HOST_USER,
                  recipient_list=[email],
                  fail_silently=False)
        return HttpResponse("<script>alert('Contact successfully created');window.location.href='/contact/'</script>")
    else:
        return HttpResponse("<script>alert('Contact not successfully');window.location.href='/contact/'</script>")

def forget(request):
    return render(request,'forget.html')

def otp(request):
    return render(request,'otp.html')

def newpass(request):
    return render(request,'newpass.html')

def forgetData(request):
  try:
    if request.method == "POST":
        adminid = request.POST['adminid']
        data = loginModel.objects.get(aid=adminid)
        if data.aid==adminid:
            x1=int(random.random()*12)
            x2=int(random.random()*14)
            x3=int(random.random()*16)
            x4=int(random.random()*12)
            code=str(x1)+str(x2)+str(x3)+str(x4)
            send_mail(subject="OTP verification from from e-Village",
                      message="Your OTP code is"+code+"regards e-Village",
                      from_email=settings.EMAIL_HOST_USER,
                      recipient_list=[adminid],
                      fail_silently=False)
            request.session['code']=code
            request.session['aid']=adminid
            return HttpResponse("<script>alert('Your OTP is sent on "+adminid+"email address . kindly check it');window.location.href='/otp/'</script>")

        else:
            return HttpResponse("<script>alert('This Id is not registered');window.location.href='/forget/'</script>")

  except loginModel.DoesNotExist:
      return HttpResponse("<script>alert('This Id is not registered');window.location.href='/forget/'</script>")

def otpData(request):
    if request.method == "POST":
        otp=request.POST['otp']
        code=request.session['code']
        if otp==code:
            request.session['adminid']=request.session['adminid']
            return HttpResponse("<script>window.location.href'/newpasss/'</script>")
        else:
            return HttpResponse("<script>alert('Invalid OTP');window.location.href'/forget/'</script>")