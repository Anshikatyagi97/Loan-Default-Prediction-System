from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import get_current_user
from app.schemas.applicant import ApplicantCreate
from app.services.prediction_service import PredictionService


router = APIRouter(
    prefix="/prediction",
    tags=["Prediction"]
)


@router.post("/")
def predict_loan_default(
    applicant: ApplicantCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    result = PredictionService.predict(applicant)

    return {
        "success": True,
        "message": "Loan default prediction generated successfully",
        "prediction": result,
    }