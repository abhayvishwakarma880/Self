from django.shortcuts import render,HttpResponse
from general.models import contactModel,loginModel
from django.core.mail import send_mail
from django.conf import settings

# Create your views here.
def dash(request):
    if request.session.has_key("aid"):
     return render(request,  'AdminZone/dash.html')
    else:
        return HttpResponse("<script>alert('First login');window.location.href='/logIn/'</script>")
def Home(request):
    return render(request,'Home.html')
def admin(request):
    return render(request,'adminZone/adminMaster.html')
def feedback(request):
    return render(request,'adminZone/feedbackMgmt.html')
def changePassword(request):
    return render(request, 'adminZone/changePassword.html')
def contentMgmt(request):
    return render(request,'adminZone/contentMgmt.html')
def logOut(request):
    return render(request, 'adminZone/logOut.html')
def login(request):
    return render(request,'adminZone/logIn.html')
def scheme(request):
    return render(request,'adminZone/scheme.html')
def feedbackMgmt(request):
    return render(request,'adminZone/feedbackMgmt.html')

def logouteData(request):
    del request.session["aid"]
    return HttpResponse("<script>alert('Logged Out');window.location.href='/logIn/'</script>")

def delData(request,id):
    data = contactModel.objects.get(id=id)
    data.delete()
    return HttpResponse("<script>alert('Record Deleted');window.location.href='/contentMgmt/'</script>")

def changeData(request,id):
    if request.session.has_key("aid"):
        if request.method=="POST":
            npass=request.POST["npass"]
            cpass=request.POST["cpass"]
            if npass==cpass:
                email=request.session["aid"]
                data=contactModel.objects.get(aid=email)
                data.passwd=npass
                data.save()
                send_mail(subject="change password updation",
                          message="Your password has been updated"+npass+"and email address ="+email+"",
                          from_email=settings.EMAIL_HOST_USER,
                          # recipient_list=[email]
                          fail_silently = False)
                return HttpResponse("<script>alert('Password Change');window.location.href='/login/'</script>")
            else:
                return HttpResponse("<script>alert('Password Sahi dal Bhai');window.location.href='/login/'</script>")