from app.routes.auth import router as auth_router
from contextlib import asynccontextmanager
from app.routes import symptoms
from fastapi import FastAPI

from app.config.db import (
    connect_database,
    close_database
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_database()

    yield

    await close_database()


app = FastAPI(
    title="Medi-Sense",
    version="1.0.0",
    lifespan=lifespan
)

app.include_router(auth_router)
app.include_router(symptoms.router)

@app.get("/")
async def home():
    return {
        "message": "Welcome to Medi-Sense API"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "project": "Medi-Sense"
    }
