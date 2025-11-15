from django.shortcuts import render, HttpResponse, get_object_or_404
# from requests import session
from .models import Student, Lgmodel
from .serializer import StudentSerializer
from rest_framework.renderers import JSONRenderer
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
# Create your views here.
# Model Object -> Single Student Data

def student_details(request,pk):
  stu = Student.objects.get(id=pk)    # make or get Object data from database
  # print(stu)
  serializer = StudentSerializer(stu) # to Convert in python object
  # print(serializer)
  # print(serializer.data)
  json_data = JSONRenderer().render(serializer.data) # to convert python object to json
  # print(json_data)
  return HttpResponse(json_data, content_type='application/json')

# Query Set -> All Student Data
def student_list(request):
  stu = Student.objects.all()    # make or get Object data from database
  # print(stu)
  serializer = StudentSerializer(stu, many=True) # to Convert in python object
  # print(serializer)
  # print(serializer.data)
  json_data = JSONRenderer().render(serializer.data) # to convert python object to json
  # print(json_data)
  return HttpResponse(json_data, content_type='application/json')

def loginn(abhay):
  return render(abhay, 'loginn.html')

def logincode(abhay):
  if abhay.method == 'POST':
    email = abhay.POST['email']
    password = abhay.POST['password']
    # if email == 'abhay@gmail.com' and password == '123456789':
    #   return HttpResponse("Login Success")
    # else:
    #   return HttpResponse("Login Fail")
    data = Lgmodel.objects.filter(email=email).first()
    if not data:
      return HttpResponse("<script>alert('Email is Wrong');window.location.href='/';</script>")
    if data.password!=password:
      return HttpResponse("<script>alert('password is Wrong');window.location.href='/';</script>")
    else:
      abhay.session['email'] = email
      return HttpResponse("<script>alert('Login Success');window.location.href='../index';</script>")
    

def index(abhay):
  sesid=abhay.session.get('email')
  if not sesid:
    return HttpResponse("<script>alert('First login');window.location.href='../'</script>")
  return render(abhay, 'index.html')



def regcode(abhay):
  
  if abhay.method == 'POST':
    name = abhay.POST['name']
    roll = abhay.POST['roll']
    address = abhay.POST['address']
    department = abhay.POST['department']
    technology = abhay.POST['technology']
    gender = abhay.POST['gender']
    Student.objects.create(name=name,roll=roll,city=address,department=department,technology=technology,gender=gender)
    return HttpResponse("<script>alert('Data Registered Successfully');window.location.href='/index'</script>")
  
def show(abhay):
  sesid=abhay.session.get('email')
  if not sesid:
    return HttpResponse("<script>alert('First login');window.location.href='../'</script>")
  stu = Student.objects.all()
  return render(abhay, 'show.html', {'stu':stu})

def delete_student(request, id):
    if request.method == "DELETE":
        try:
            student = Student.objects.get(id=id)
            student.delete()
            return JsonResponse({'message': 'Student deleted successfully'}, status=200)
        except Student.DoesNotExist:
            return JsonResponse({'error': 'Student not found'}, status=404)
    return JsonResponse({'error': 'Invalid request method'}, status=400)

def showP(abhay,id):
  sesid=abhay.session.get('email')
  if not sesid:
    return HttpResponse("<script>alert('First login');window.location.href='../'</script>")
  data = Student.objects.filter(id=id)
  return render(abhay, 'card.html', {"data": data})

# def showP(abhay):
#   return render(abhay, 'card.html')

def edit(abhay,id):
  data = Student.objects.filter(id=id)
  return render(abhay, 'edit.html', {"data": data})

def editcode(abhay):
  # student = get_object_or_404(Student, id=id)
  if abhay.method == 'POST':
    name = abhay.POST['name']
    id = abhay.POST['id']
    roll = abhay.POST['roll']
    address = abhay.POST['address']
    department = abhay.POST['department']
    technology = abhay.POST['technology']
    gender = abhay.POST['gender']
    # Student.objects.create(name=name,roll=roll,city=address,department=department,technology=technology,gender=gender)
    # student.save()
    Student.objects.filter(id=id).update(name=name,roll=roll,city=address,department=department,technology=technology,gender=gender)
    return HttpResponse("<script>alert('Update Successfully');window.location.href='/show'</script>")
  

# def editcode(request, id):
#     student = get_object_or_404(Student, id=id)  # safely get student object

#     if request.method == 'POST':
#         name = request.POST.get('name')
#         roll = request.POST.get('roll')
#         address = request.POST.get('city')
#         department = request.POST.get('department')
#         technology = request.POST.get('technology')
#         gender = request.POST.get('gender')

#         # Update fields
#         student.name = name
#         student.roll = roll
#         student.city = address
#         student.department = department
#         student.technology = technology
#         student.gender = gender
#         student.save()

#         return HttpResponse("<script>alert('Update Successfully');window.location.href='/index'</script>")

    # For GET request, show the edit form with existing data
    # return render(request, 'edit_form.html', {'student': student})

