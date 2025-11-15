# text = input("Enter string :")
# if text == text[::-1]:
#   print(text, " is palidrone")
# else:
#   print(text, "is not palidrone")

# manually 
text = input("Enter string :")
re = ""
for i in text:
  re = i + re
if text == re:
  print("palidrone")
else:
  print("not palidrone")