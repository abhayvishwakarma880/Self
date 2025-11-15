import requests
API = "http://127.0.0.1:8000/stuinfo/"

r = requests.get(url = API)
data = r.json()
print(data)