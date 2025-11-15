# value = input("Enter Your Value: ")
def check_type(value):
  if type(value) == str:
    print(f"{value } is string")
  elif type(value) == int:
    print(f"{value} is intger")
  elif type(value) == float:
    print(f"{value} is float")
  elif type(value) == dict:
    print(f"{value} is dict")
  elif type(value) == list:
    print(f"{value} is list")
  elif type(value) == tuple:
    print(f"{value} is tuple")
  else:
    print(f"{value } is not string")
check_type(['abhahy'])