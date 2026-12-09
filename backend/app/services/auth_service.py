from app.models.user import create_user_document
from pymongo.errors import DuplicateKeyError
from fastapi import HTTPException, status

from app.config import db
from app.utils.security import hash_password, verify_password, create_access_token


async def register_user(user_data):

    users_collection = db.database["users"]

    existing_user = await users_collection.find_one({
        "email": str(user_data.email).lower()
    })

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    hashed_password = hash_password(user_data.password)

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


async def login_user(user_data):

    users_collection = db.database["users"]

    # Find user by email
    user = await users_collection.find_one({
        "email": str(user_data.email).lower()
    })

    # Check if user exists
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # Verify password
    if not verify_password(user_data.password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # Generate JWT token
    access_token = create_access_token(
        data={"sub": str(user["_id"])}
    )

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"]
        }
    }
