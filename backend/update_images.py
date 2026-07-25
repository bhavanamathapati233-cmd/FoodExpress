from foodapp.mongodb import foods_collection

food_images = {
    "Classic Veg Burger": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    "Chicken Cheese Burger": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
    "Double Patty Burger": "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600",
    "Spicy Paneer Burger": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600",
    "BBQ Chicken Burger": "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600",

    "Margherita Pizza": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    "Farmhouse Pizza": "https://images.unsplash.com/photo-1548365328-9f547fb0953b?w=600",
    "Cheese Corn Pizza": "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600",
    "Chicken Tikka Pizza": "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=600",
    "Mexican Green Wave Pizza": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600"
}

for name, image in food_images.items():
    foods_collection.update_one(
        {"name": name},
        {"$set": {"image": image}}
    )

print("Images updated successfully!")