from django.shortcuts import render, redirect
from .forms import StudentForm

# Create your views here.
# def index(request):
#   return render(request, 'index.html')




def index(request):
    if request.method == 'POST':
        form = StudentForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('success')
    else:
        form = StudentForm()
    
    return render(request, 'index.html', {'form': form})

def success(request):
    return render(request, 'index.html')