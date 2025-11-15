from django.shortcuts import render,HttpResponse, redirect
from .models import Regtbl
from django.contrib import messages
# Create your views here.
def index(request):
  return render(request, 'index.html')

def regcode(request):
  if request.method == 'POST':
    name = request.POST.get('name')
    email = request.POST.get('email')
    password = request.POST.get('password')
    gender = request.POST.get('gender')
    course = request.POST.get('course')
    mob = request.POST.get('mob')
    dob = request.POST.get('dob')
    adds = request.POST.get('adds') 
    pincode = request.POST.get('pincode')
    Regtbl.objects.create(name=name, email=email,passs=password, gender=gender, course=course, Mobile=mob, DOB=dob, address=adds, pincode=pincode)
    messages.success(request, "Your form has been submitted successfully!")
    return redirect('../login')
  
def login(reqeust):
  return render(reqeust, 'login.html')
  
def logincode(request):
  if request.method == 'POST':
    email = request.POST.get('email')
    password = request.POST.get('password')
    data = Regtbl.objects.filter(email=email).first()
    if not data:
      return HttpResponse("<script>alert('email is wrong'); window.location.href='../login'</script>")
    if data.passs !=password:
      return HttpResponse("<script>alert('password is wrong'); window.location.href='../login'</script>")
    else:
      request.session['user'] = {'id': data.id, 'name': data.name, 'email': data.email,'gender': data.gender,'course': data.course,'mobile': data.Mobile,'dob': str(data.DOB),'address': data.address,'pincode': data.pincode,}
      return HttpResponse("<script>alert('login successfull'); window.location.href='../dashboard'</script>")
    
def dashbord(request):
  user = request.session.get('user')
  if not user:
    return HttpResponse("<script>alert('login first'); window.location.href='../login'</script>")
  data = Regtbl.objects.all()
  return render(request, 'dashbord.html',{'user': user, 'data': data})

def logout(request):
  request.session.flush()
  return HttpResponse("<script>alert('Logout'); window.location.href='../login'</script>")

def delete(request, id):
  data = Regtbl.objects.filter(id=id)
  data.delete()
  return HttpResponse("<script>alert('Data Deleted'); window.location.href='../dashboard'</script>")

def update(request,id):
  data = Regtbl.objects.filter(id=id)
  return render(request, 'update.html', {'data': data})

def updatecode(request):
  if request.method == 'POST':
    id = request.POST.get('id') 
    name = request.POST.get('name')
    email = request.POST.get('email')
    password = request.POST.get('password')
    gender = request.POST.get('gender')
    course = request.POST.get('course')
    mob = request.POST.get('mob')
    dob = request.POST.get('dob')
    adds = request.POST.get('adds') 
    pincode = request.POST.get('pincode')
    Regtbl.objects.filter(id=id).update(name=name, email=email,passs=password, gender=gender, course=course, Mobile=mob, DOB=dob, address=adds, pincode=pincode)
    return redirect('../dashboard')