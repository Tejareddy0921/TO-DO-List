from fastapi import APIRouter, HTTPException
from database.config import db
from model.user import UserCreate, UserEdit
from services.auth import create_user

router = APIRouter(prefix="/users", tags=["Users"])

@router.post("/")
def register_user(user: UserCreate):

    user_id = create_user(user.model_dump())

    return {
        "message": "User created successfully",
        "user_id": user_id
    }
@router.put("/update")
def register_user_update(user: UserEdit):
    update_data = user.model_dump(exclude_unset=True)
    update_data.pop("username", None)

    if not update_data:
        return {"message": "No data to update"}

    result = db.users.update_one(
        {"username": user.username},
        {"$set": update_data}
    )

    if result.modified_count == 0:
        return {"message": "No user updated"}

    return {"message": "User updated successfully"}

@router.delete("/delete/{username}")
def register_user_delete(username: str):
    result = db.users.delete_one({"username": username})

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {"message": "User deleted successfully"}