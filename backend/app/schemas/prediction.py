from datetime import datetime
from pydantic import BaseModel, ConfigDict


# ==========================================
# Prediction Request
# ==========================================
class PredictionRequest(BaseModel):
    applicant_id: int


# ==========================================
# Prediction Response
# ==========================================
class PredictionResponse(BaseModel):
    id: int

    applicant_id: int

    prediction: str

    probability: float

    confidence_score: float

    risk_category: str

    model_name: str

    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# ==========================================
# Dashboard Prediction Card
# ==========================================
class PredictionSummary(BaseModel):
    prediction: str
    probability: float
    risk_category: str