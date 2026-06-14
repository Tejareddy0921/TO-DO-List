from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017")

db = client["todo_db"]


def init_db():
    if "users" not in db.list_collection_names():
        db.create_collection("users")

    db.users.create_index("username", unique=True)
