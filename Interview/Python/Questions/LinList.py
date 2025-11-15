# Find the largest element in a list without using max().
numbers = [1,2,3,6,42,10]
max = numbers[0]
for i in numbers:
  if i > max:
    max = i
print(max)