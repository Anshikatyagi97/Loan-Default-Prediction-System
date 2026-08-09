from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    ForeignKey,
    DateTime
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class Applicant(Base):
    __tablename__ = "applicants"

    id = Column(Integer, primary_key=True, index=True)

    # Relationship with User
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    # Personal Information
    full_name = Column(String(100), nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String(20), nullable=False)
    marital_status = Column(String(20), nullable=False)
    dependents = Column(Integer, default=0)

    # Education & Employment
    education = Column(String(50), nullable=False)
    employment_type = Column(String(50), nullable=False)
    self_employed = Column(String(10), nullable=False)

    # Financial Details
    annual_income = Column(Float, nullable=False)
    applicant_income = Column(Float, nullable=False)
    coapplicant_income = Column(Float, default=0)

    loan_amount = Column(Float, nullable=False)
    loan_term = Column(Integer, nullable=False)
    loan_purpose = Column(String(100), nullable=False)

    # Credit Information
    credit_history = Column(Integer, nullable=False)
    cibil_score = Column(Integer, nullable=False)
    existing_loans = Column(Integer, default=0)
    existing_debts = Column(Float, default=0)
    debt_to_income_ratio = Column(Float, default=0)

    # Property
    property_area = Column(String(50), nullable=False)

    # Timestamp
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    # Relationship
    user = relationship("User")