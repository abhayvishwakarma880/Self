from rest_framework import serializers
class StudentSerializer(serializers.Serializer):
  id = serializers.IntegerField()
  name = serializers.CharField(max_length=100)
  roll = serializers.IntegerField()
  city = serializers.CharField(max_length=100)
  department=serializers.CharField(max_length=100)
  technology=serializers.CharField(max_length=100)
  gender=serializers.CharField(max_length=100)