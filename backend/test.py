from foodapp.mongodb import foods_collection

foods = [

    # Burger
    {
        "name": "Classic Veg Burger",
        "price": 149,
        "rating": 4.5,
        "category": "Burger",
        "time": "20 mins"
    },
    {
        "name": "Chicken Cheese Burger",
        "price": 249,
        "rating": 4.8,
        "category": "Burger",
        "time": "25 mins"
    },
    {
        "name": "Double Patty Burger",
        "price": 299,
        "rating": 4.7,
        "category": "Burger",
        "time": "30 mins"
    },
    {
        "name": "Spicy Paneer Burger",
        "price": 219,
        "rating": 4.6,
        "category": "Burger",
        "time": "25 mins"
    },
    {
        "name": "BBQ Chicken Burger",
        "price": 279,
        "rating": 4.7,
        "category": "Burger",
        "time": "30 mins"
    },


    # Pizza
    {
        "name": "Margherita Pizza",
        "price": 299,
        "rating": 4.6,
        "category": "Pizza",
        "time": "30 mins"
    },
    {
        "name": "Farmhouse Pizza",
        "price": 399,
        "rating": 4.8,
        "category": "Pizza",
        "time": "35 mins"
    },
    {
        "name": "Cheese Corn Pizza",
        "price": 349,
        "rating": 4.5,
        "category": "Pizza",
        "time": "30 mins"
    },
    {
        "name": "Chicken Tikka Pizza",
        "price": 499,
        "rating": 4.7,
        "category": "Pizza",
        "time": "40 mins"
    },
    {
        "name": "Mexican Green Wave Pizza",
        "price": 379,
        "rating": 4.6,
        "category": "Pizza",
        "time": "35 mins"
    },


    # Biryani
    {
        "name": "Hyderabadi Chicken Biryani",
        "price": 299,
        "rating": 4.9,
        "category": "Biryani",
        "time": "45 mins"
    },
    {
        "name": "Mutton Biryani",
        "price": 399,
        "rating": 4.8,
        "category": "Biryani",
        "time": "50 mins"
    },
    {
        "name": "Veg Biryani",
        "price": 229,
        "rating": 4.5,
        "category": "Biryani",
        "time": "40 mins"
    },
    {
        "name": "Egg Biryani",
        "price": 249,
        "rating": 4.6,
        "category": "Biryani",
        "time": "40 mins"
    },
    {
        "name": "Paneer Biryani",
        "price": 279,
        "rating": 4.7,
        "category": "Biryani",
        "time": "40 mins"
    },


    # South Indian
    {
        "name": "Masala Dosa",
        "price": 120,
        "rating": 4.7,
        "category": "South Indian",
        "time": "20 mins"
    },
    {
        "name": "Rava Dosa",
        "price": 140,
        "rating": 4.6,
        "category": "South Indian",
        "time": "20 mins"
    },
    {
        "name": "Pongal",
        "price": 100,
        "rating": 4.5,
        "category": "South Indian",
        "time": "15 mins"
    },
    {
        "name": "Uttapam",
        "price": 130,
        "rating": 4.6,
        "category": "South Indian",
        "time": "20 mins"
    },
    {
        "name": "Mysore Masala Dosa",
        "price": 160,
        "rating": 4.8,
        "category": "South Indian",
        "time": "25 mins"
    },


    # Chinese
    {
        "name": "Veg Fried Rice",
        "price": 180,
        "rating": 4.5,
        "category": "Chinese",
        "time": "25 mins"
    },
    {
        "name": "Chicken Fried Rice",
        "price": 260,
        "rating": 4.7,
        "category": "Chinese",
        "time": "30 mins"
    },
    {
        "name": "Schezwan Noodles",
        "price": 230,
        "rating": 4.6,
        "category": "Chinese",
        "time": "25 mins"
    },
    {
        "name": "Chilli Paneer",
        "price": 280,
        "rating": 4.7,
        "category": "Chinese",
        "time": "30 mins"
    },
    {
        "name": "Dragon Chicken",
        "price": 320,
        "rating": 4.8,
        "category": "Chinese",
        "time": "35 mins"
    },


    # Desserts
    {
        "name": "Chocolate Brownie",
        "price": 150,
        "rating": 4.7,
        "category": "Desserts",
        "time": "15 mins"
    },
    {
        "name": "Vanilla Ice Cream",
        "price": 120,
        "rating": 4.5,
        "category": "Desserts",
        "time": "10 mins"
    },
    {
        "name": "Chocolate Lava Cake",
        "price": 220,
        "rating": 4.8,
        "category": "Desserts",
        "time": "20 mins"
    },
    {
        "name": "Fruit Custard",
        "price": 130,
        "rating": 4.4,
        "category": "Desserts",
        "time": "15 mins"
    },
    {
        "name": "Ice Cream Sundae",
        "price": 200,
        "rating": 4.7,
        "category": "Desserts",
        "time": "15 mins"
    },


    # Snacks
    {
        "name": "Aloo Samosa",
        "price": 40,
        "rating": 4.5,
        "category": "Snacks",
        "time": "10 mins"
    },
    {
        "name": "Cheese Garlic Bread",
        "price": 180,
        "rating": 4.6,
        "category": "Snacks",
        "time": "20 mins"
    },
    {
        "name": "Chicken Wings",
        "price": 260,
        "rating": 4.8,
        "category": "Snacks",
        "time": "25 mins"
    },
    {
        "name": "Pani Puri",
        "price": 60,
        "rating": 4.4,
        "category": "Snacks",
        "time": "10 mins"
    },
    {
        "name": "Corn Chaat",
        "price": 90,
        "rating": 4.5,
        "category": "Snacks",
        "time": "15 mins"
    },


    # Soft Drinks
    {
        "name": "Coca Cola",
        "price": 60,
        "rating": 4.5,
        "category": "Soft Drinks",
        "time": "5 mins"
    },
    {
        "name": "Pepsi",
        "price": 60,
        "rating": 4.4,
        "category": "Soft Drinks",
        "time": "5 mins"
    },
    {
        "name": "Fresh Lime Soda",
        "price": 90,
        "rating": 4.6,
        "category": "Soft Drinks",
        "time": "10 mins"
    },
    {
        "name": "Oreo Shake",
        "price": 180,
        "rating": 4.8,
        "category": "Soft Drinks",
        "time": "15 mins"
    },
    {
        "name": "Strawberry Milkshake",
        "price": 160,
        "rating": 4.7,
        "category": "Soft Drinks",
        "time": "15 mins"
    }

]

result = foods_collection.insert_many(foods)

print("Inserted:", len(result.inserted_ids), "items")