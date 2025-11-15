num = int(input("Enter Any Number : "))

if num <= 1:
  print(num, "is not Prime Number")

else:
  is_prime = True
  for i in range(2, num,1):
    if num % i == 0:
      is_prime = False
      break
  if is_prime:
    print(num, "is prime number")
  else:
    print(num, "is not prime number")
  

