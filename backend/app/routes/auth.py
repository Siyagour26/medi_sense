
from fastapi import APIRouter, status

from app.schemas.user import UserRegister, UserResponse, UserLogin
from app.services.auth_service import register_user, login_user

router = APIRouter(prefix="/api/auth",tags=["Authentication"])


@router.post("/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
async def register(user_data: UserRegister):
    return await register_user(user_data)


@router.post("/login",status_code=status.HTTP_200_OK)
async def login(user_data: UserLogin):
    return await login_user(user_data)
