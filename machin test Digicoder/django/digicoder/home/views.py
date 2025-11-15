from django.shortcuts import render, HttpResponse

# Create your views here.

# username => abhay
# password => abhay

def index(request):
  return render(request, 'index.html')
def index(request):
  return render(request, 'index.html')
def contact(request):
  if request.method == 'POST':
    name = name
  
  return render(request, 'contact.html')