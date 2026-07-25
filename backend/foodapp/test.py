from foodapp.mongodb import foods_collection

print("Testing insert")

result = foods_collection.insert_one({
    "name": "Chicken Burger",
    "price": 199,
    "rating": 4.8,
    "category": "Burger",
    "time": "20 mins"
})

print("Inserted ID:", result.inserted_id)