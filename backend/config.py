import os
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

# MongoDB URI
MONGO_URI = os.getenv("MONGO_URI")