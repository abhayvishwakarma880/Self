
students = ['ajay', 'abhay', 'ankit', 'nikki', 'sonam']

# Break => stop
for student in students:
  if student == 'nikki':
    break
  print(student)

# continue => skip of list 
for student in students:
  if student == "nikki":
    continue
  print(student)