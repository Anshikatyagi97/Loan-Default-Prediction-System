import os
import joblib
import pandas as pd

from app.schemas.applicant import ApplicantCreate


BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.dirname(os.path.abspath(__file__))
    )
)

MODEL_PATH = os.path.join(
    BASE_DIR,
    "ml",
    "loan_default_model.pkl"
)


class PredictionService:

    @staticmethod
    def predict(applicant: ApplicantCreate):

        if not os.path.exists(MODEL_PATH):
            raise FileNotFoundError(
                "ML model not found. Please run ml/train_model.py first."
            )

        model = joblib.load(MODEL_PATH)

        input_data = pd.DataFrame(
            [
                {
                    "cibil_score": applicant.cibil_score,
                    "annual_income": applicant.annual_income,
                    "debt_to_income_ratio": applicant.debt_to_income_ratio,
                    "credit_history": applicant.credit_history,
                }
            ]
        )

        prediction = int(model.predict(input_data)[0])

        probabilities = model.predict_proba(input_data)[0]

        default_probability = float(probabilities[1])
        approval_probability = float(probabilities[0])

        if prediction == 1:
            prediction_label = "Default"
        else:
            prediction_label = "No Default"

        if default_probability < 0.30:
            risk_category = "Low"
        elif default_probability < 0.60:
            risk_category = "Medium"
        else:
            risk_category = "High"

        confidence_score = max(
            default_probability,
            approval_probability
        ) * 100

        return {
            "prediction": prediction_label,
            "probability": round(default_probability, 4),
            "confidence_score": round(confidence_score, 2),
            "risk_category": risk_category,
            "model_name": "Random Forest Classifier"
        }