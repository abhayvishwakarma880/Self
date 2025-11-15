# 4.	Write a python program to print the contents of a directory using the os module search online for the function which does that.  

import os

# Specify the directory path
directory_path = '/vil'  # Current directory, you can replace it with any path

# List the contents of the directory
contents = os.listdir(directory_path)

# Print the contents
for item in contents:
    print(item)
