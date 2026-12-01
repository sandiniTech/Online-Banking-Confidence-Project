
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.v1.router import api_router


app = FastAPI(
    title=settings.PROJECT_NAME,
    description="API for the Online Banking Confidence Project.",
    version="1.0.0",
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Main Route
@app.get("/")
def root():
    return {
        "message": "Online Banking Confidence Project API",
        "status": "running",
    }


# API Router Registration
app.include_router(
    api_router,
    prefix=settings.API_V1_PREFIX,
)
