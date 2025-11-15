f = open("a.txt", "w")
f.write("Hellow Abhay\n")
f.write("Hellow Ankit\n")
f.close()

f = open("a.txt", "r")
print(f.read())