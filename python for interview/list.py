# List is muteable it means list is changeable
#  [] => square brackest
marks = [95, 98, 97,]
print(marks)

Nmarks = [95, 98, 97,'abhay']
print( "first mark is : " + Nmarks[3])

# for loop for access all element of list
print('access element')
for score in marks:
  print(score)

# Method of list

# 1. append => Add new element in the list of the end of list
print("add new element at last position")
marks.append(99)
print(marks)

# 2. insert => Add new element in the list at any position 
print('add new element at any postion')
marks.insert(1, 10) # 1 is index and 10 is value
print(marks)

# 3. To check any element to exist in the list ... Its also give boolean value like that True and false
print('to check any element in exist in the list')
print(99 in marks)
print(33 in marks)

# 4. len() => To find lenght of the list
print('lenght of the list ')
print(len(marks))

# 5. access all alement from While loop 
print('access all alement from While loop ')
i =1 
while i < len(marks):
  print(marks[i])
  i = i + 1

# 6. clear() => To delete all element of the list
print('To delete all element of the list')
marks.clear()
print(marks)