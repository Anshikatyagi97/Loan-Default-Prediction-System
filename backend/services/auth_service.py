from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate
from app.security import (
    hash_password,
    verify_password,
    create_access_token,
)


class AuthService:

    @staticmethod
    def get_user_by_email(db: Session, email: str):
        return db.query(User).filter(User.email == email).first()

    @staticmethod
    def register_user(db: Session, user: UserCreate):

        existing_user = AuthService.get_user_by_email(
            db,
            user.email
        )

        if existing_user:
            raise ValueError("Email already registered")

        db_user = User(
            full_name=user.full_name,
            email=user.email,
            password=hash_password(user.password),
            role="user"
        )

        db.add(db_user)
        db.commit()
        db.refresh(db_user)

        return db_user

    @staticmethod
    def login_user(db: Session, email: str, password: str):

        user = AuthService.get_user_by_email(
            db,
            email
        )

        if not user:
            return None

        if not verify_password(
            password,
            user.password
        ):
            return None

        token = create_access_token(
            data={
                "sub": user.email
            }
        )

        return {
            "access_token": token,
            "token_type": "bearer",
            "user": user
        }