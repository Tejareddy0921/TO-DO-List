from fastapi import FastAPI
from database.config import init_db
from router.admin import router as admin_router
from router.todo import router as user_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins =["*"],
    allow_credentials = True,
    allow_methods =["*"],
    allow_headers = ["*"],
)

@app.on_event("startup")
def startup():
    init_db()


app.include_router(admin_router)
app.include_router(user_router)


@app.get("/")
def home():
    return {"message": "Hello FastAPI"}

