import requests

url = "http://127.0.0.1:5000/add-transaction"

data = {
    "type": "expense",
    "amount": 500,
    "description": "pizza restaurant"
}

res = requests.post(url, json=data)

print(res.json())