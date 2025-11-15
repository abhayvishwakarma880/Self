from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Student
from .serializers import StudentSerializer
import io
from rest_framework.parsers import JSONParser
# Create your views here.

@csrf_exempt
def student_api(request):
  #=========GET METHOD=========
  if request.method == 'GET':
    id = request.GET.get('id', None)

    if id is not None:
      try:
        student = Student.objects.get(id=id)
        serializer = StudentSerializer(student)
        return JsonResponse(serializer.data, safe=False)
      except StudentSerializer.DoesNotExist:
        return JsonResponse({'msg': 'data not found'}, status = 404)
    
    student = Student.objects.all()
    serializer = StudentSerializer(student, many=True)
    return JsonResponse(serializer.data, safe=False)
  
  #========= POST METHOD ==============
  
  if request.method == 'POST':

    json_data = request.body
    stream = io.BytesIO(json_data)
    pythondata = JSONParser().parse(stream)
    serializer = StudentSerializer(data = pythondata)

    if serializer.is_valid:
      serializer.save()
      return JsonResponse({'msg': 'data Created'}, safe=False, status=201)
    return JsonResponse(serializer.error, safe=False, status=400)
  
  #========== PUT METHOD ================

  if request.method == 'PUT':

    json_data = request.body
    stream = io.BytesIO(json_data)
    pythondata = JSONParser().parse(stream)

    id = pythondata.get('id')
    try:
      student = Student.objects.get(id=id)
    except student.DoesNotExist:
      return JsonResponse({'msg': 'student Not found'}, status=404)
    
    serializer = StudentSerializer(Student, data = pythondata, partial=True)
    if serializer.is_valid:
      serializer.save()
      return JsonResponse({'msg': 'data updated'})
    return JsonResponse(serializer.error, safe=False, status=400)
  
  #============== DELETE METHOD ===============

  if request.method == 'DELETE':

    json_data = request.body
    stream = io.BytesIO(json_data)
    pythondata = JSONParser().parse(stream)

    id = pythondata.get('id')
    try:
      student = Student.objects.get(id=id)
      student.delete()
      return JsonResponse({'msg': 'data deleted successfully'})
    except student.DoesNotExist:
      return JsonResponse({'msg': 'No Student Found '}, status=400)
