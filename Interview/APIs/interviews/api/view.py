from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
from .models import Student
from .serializers import StudentSerializer
from django.http import JsonResponse
import io
from rest_framework.parsers import JSONParser
@csrf_exempt

def student(request):

  #============ GET METHOD ===========
  if request.method == 'GET':

    id = request.GET.get('id', None)

    if id is not None:
      try:
        student = Student.objects.get(id=id)
        serializer = StudentSerializer(student)
        return JsonResponse(serializer.data, safe=False)
      except serializer.DoesNotExist:
        return JsonResponse({'msg': 'student not found'}, status=404)
    
    student = Student.objects.all()
    serializer = StudentSerializer(student, many=True)
    return JsonResponse(serializer.data, safe=False)
  

  if request.method == 'POST':
    json_data = request.body
    stream = io.BytesIO(json_data)
    pythondata = JSONParser().parse(stream)
    serializer = StudentSerializer(data = pythondata)
    if serializer.is_valid:
      serializer.save()
      return JsonResponse({'msg': 'data create'}, status=200)
    return JsonResponse(serializer.error,safe=False, status=404)
  
  if request.method == 'PUT':
    json_data = request.body
    stream = io.BytesIO(json_data)
    pythondata = JSONParser().parse(stream)

    id = pythondata.get('id')
    try:
      student = Student.objects.get(id=id)
    except student.DoesNotExist:
      return JsonResponse({'msg': 'Student not found'})
    
    serializer = StudentSerializer(student, data = pythondata, partial=True)
    if serializer.is_valid:
      serializer.save()
      return JsonResponse({'msg': 'data updated'})
    return JsonResponse(serializer.error, safe=False, status=400)
  
  if request.method == 'DELETE':
    json_data = request.body
    stream = io.BytesIO(json_data)
    pythondata = JSONParser().parse(stream)

    id = pythondata.get('id')
    try:
      student = Student.objects.get(id=id)
      student.delete()
      return JsonResponse({'msg': 'data deleted'})
    except student.DoesNotExist:
      return JsonResponse({'msg': 'Student not found'}, stutus=400)
  
