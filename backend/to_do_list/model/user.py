from pydantic import BaseModel


class LoginRequest(BaseModel):
    username: str
    password: str


class UserCreate(BaseModel):
    username: str
    password: str
    email: str


class UserEdit(BaseModel):
    username: str
    password: str | None = None
    email: str | None = None
