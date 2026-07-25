import os
from dotenv import load_dotenv
from pymongo import MongoClient

# Load .env file
load_dotenv()

# MongoDB connection details
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "food_delivery")

# Connect to MongoDB
client = MongoClient(MONGO_URI)

# Select database
db = client[DATABASE_NAME]

# Select collection
foods_collection = db["foods"]

# Test connection
try:
    client.admin.command("ping")
    print("MongoDB connected successfully")
    print("Database:", DATABASE_NAME)
except Exception as e:
    print("MongoDB connection failed:", e)