
from dotenv import load_dotenv
from pymongo import AsyncMongoClient
import os

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME")

client = None
database = None


async def connect_database():
    global client, database

    if not MONGODB_URL or not DATABASE_NAME:
        raise ValueError("MongoDB environment variables are missing!")

    client = AsyncMongoClient(MONGODB_URL)

    try:
        await client.admin.command("ping")

        database = client[DATABASE_NAME]

        print("MongoDB connected successfully!")

    except Exception:
        await client.close()
        client = None
        database = None
        raise


async def close_database():
    global client, database

    if client:
        await client.close()
        client = None
        database = None

        print("MongoDB connection closed!")
