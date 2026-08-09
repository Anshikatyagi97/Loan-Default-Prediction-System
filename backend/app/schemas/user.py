from pydantic import BaseModel, EmailStr, ConfigDict
from datetime import datetime


# ----------------------------
# User Registration
# ----------------------------
class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str


# ----------------------------
# User Login
# ----------------------------
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# ----------------------------
# User Response
# ----------------------------
class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    role: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# ----------------------------
# JWT Token
# ----------------------------
class Token(BaseModel):
    access_token: str
    token_type: str


# ----------------------------
# Token Payload
# ----------------------------
class TokenData(BaseModel):
    email: str | None = None