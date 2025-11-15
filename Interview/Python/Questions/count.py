# Count vowels and consonants in a string.
text = input("Enter Anythings: ")
vovels = "aeiouAEIOU"
vovels_count = 0
consonants_count = 0
for i in text:
  if i in vovels:
    vovels_count +=1
  else:
    consonants_count +=1
print("vovels is,", vovels_count)
print("consonants is,", consonants_count)