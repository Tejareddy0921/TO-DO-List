from fastapi import APIRouter, HTTPException
from pymongo.errors import DuplicateKeyError
from model.user import LoginRequest
from services.auth import authenticate_user, create_user, get_user_by_username


router = APIRouter()


@router.post('/login')
def login(data: LoginRequest):
    username = data.username.strip()

    if not username or not data.password:
        raise HTTPException(
            status_code=400,
            detail="Username and password are required"
        )

    user = authenticate_user(username, data.password)

    if user:
        return {"message": "login successful"}

    raise HTTPException(
        status_code=401,
        detail="Invalid username and password"
    )


@router.post('/newuser')
def create_or_login_user(data: LoginRequest):
    username = data.username.strip()

    if not username or not data.password:
        raise HTTPException(
            status_code=400,
            detail="Username and password are required"
        )

    user = get_user_by_username(username)

    if not user:
        try:
            user_id = create_user({
                "username": username,
                "password": data.password
            })
        except DuplicateKeyError:
            raise HTTPException(
                status_code=409,
                detail="Username already exists"
            )

        return {
            "message": "New user created successfully",
            "user_id": user_id
        }

    if user.get("password") == data.password:
        return {"message": "Login successful"}

    raise HTTPException(
        status_code=401,
        detail="Invalid password"
    )
