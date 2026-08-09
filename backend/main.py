from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.prediction import router as prediction_router

from app.config import settings
from app.database import Base, engine

# Import all models so SQLAlchemy can create tables
from app.models import User, Applicant, Prediction

# Import Routers
from app.routers.auth import router as auth_router


# ==========================================
# Create Database Tables
# ==========================================
Base.metadata.create_all(bind=engine)


# ==========================================
# FastAPI App
# ==========================================
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    debug=settings.DEBUG,
)


# ==========================================
# CORS
# ==========================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # React URL later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# Home Route
# ==========================================
@app.get("/")
def root():
    return {
        "message": "Loan Default Prediction System API",
        "status": "Running",
        "version": settings.APP_VERSION,
    }


# ==========================================
# Register Routers
# ==========================================
app.include_router(auth_router)
app.include_router(prediction_router)