# Reverse a string without using [::-1].
text = input("enter string : ")
# print(text[::-1])
# r = ""
# for i in text:
#   r = i + r
# print(r)

r = ""
for i in text:
  r = i + r
print(r)