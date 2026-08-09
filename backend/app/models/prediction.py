from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime,
    ForeignKey
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)

    # Relationship
    applicant_id = Column(
        Integer,
        ForeignKey("applicants.id"),
        nullable=False
    )

    # Prediction Result
    prediction = Column(
        String(20),
        nullable=False
    )  # Default / No Default

    probability = Column(
        Float,
        nullable=False
    )

    confidence_score = Column(
        Float,
        nullable=False
    )

    risk_category = Column(
        String(20),
        nullable=False
    )  # Low / Medium / High

    model_name = Column(
        String(50),
        default="Random Forest"
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    applicant = relationship("Applicant")