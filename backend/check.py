from foodapp.mongodb import foods_collection

print("Total foods:", foods_collection.count_documents({}))

for food in foods_collection.find():
    print(food["name"], "-", food["category"])