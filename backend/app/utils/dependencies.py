
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson import ObjectId

from app.config import db
from app.utils.security import decode_access_token


security = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"}
    )

    # Verify JWT
    payload = decode_access_token(token)

    if payload is None:
        raise credentials_exception

    # Extract user ID
    user_id = payload.get("sub")

    if not user_id or not ObjectId.is_valid(user_id):
        raise credentials_exception

    # Find user in MongoDB
    user = await db.database["users"].find_one({
        "_id": ObjectId(user_id)
    })

    if user is None:
        raise credentials_exception

    return user
