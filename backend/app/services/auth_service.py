
from fastapi import HTTPException, status
from pymongo.errors import DuplicateKeyError

from app.config import db
from app.models.user import create_user_document
from app.utils.security import hash_password


async def register_user(user_data):

    users_collection = db.database["users"]

    # Check existing user
    existing_user = await users_collection.find_one({
        "email": str(user_data.email).lower()
    })

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    # Hash password
    hashed_password = hash_password(user_data.password)

    # Create user document
    user_document = create_user_document(
        name=user_data.name,
        email=str(user_data.email).lower(),
        hashed_password=hashed_password
    )

    try:
        result = await users_collection.insert_one(user_document)

    except DuplicateKeyError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    return {
        "id": str(result.inserted_id),
        "name": user_document["name"],
        "email": user_document["email"],
        "created_at": user_document["created_at"]
    }
