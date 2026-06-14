from database.config import db


def authenticate_user(username: str, password: str):
    user = db.users.find_one({
        "username": username,
        "password": password
    })
    return user


def get_user_by_username(username: str):
    return db.users.find_one({"username": username})


def create_user(user_data: dict):
    result = db.users.insert_one(user_data)
    return str(result.inserted_id)
