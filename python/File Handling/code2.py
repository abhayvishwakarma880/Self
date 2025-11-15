import os
print(os.path.exists("ab.txt"))

#Delete File

if os.path.exists("ab.txt"):
  f = open("a.txt", "w")
  f.write("hellow ABhay")
  f.close()
  f = open("a.txt", "r")
  print(f.read())
else:
  print("File is not Exist")