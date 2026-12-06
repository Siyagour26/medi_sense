
from datetime import datetime, timezone


def create_user_document(
    name: str,
    email: str,
    hashed_password: str) -> dict:

    current_time = datetime.now(timezone.utc)

    user = {
        "name": name,
        "email": email,
        "password": hashed_password,
        "created_at": current_time,
        "updated_at": current_time
    }

    return user
