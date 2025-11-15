num = int(input("Enter Number"))
a, b = 0,1
if num <=0:
  print("enter positive number")
elif num == 1:
  print("fibonacci series is : ", a)
else:
  print("fibonacci series is : ", end=" ")
  for i in range(num):
    print(a, end=" ")
    a, b=b, a+b