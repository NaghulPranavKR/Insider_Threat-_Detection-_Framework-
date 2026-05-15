from pymongo import MongoClient
from config import MONGO_URI   # 👈 IMPORTANT

client = MongoClient(MONGO_URI)

db = client["insider_threat_db"]

users_collection = db["users"]
actions_collection = db["actions"]
tasks_collection = db["tasks"]
flags_collection = db["flags"]