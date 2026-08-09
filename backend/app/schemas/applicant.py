from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


# ==========================================
# Applicant Create Schema
# ==========================================
class ApplicantCreate(BaseModel):
    full_name: str = Field(..., min_length=3, max_length=100)

    age: int = Field(..., ge=18, le=80)

    gender: str
    marital_status: str
    dependents: int = Field(..., ge=0, le=10)

    education: str
    employment_type: str
    self_employed: str

    annual_income: float = Field(..., gt=0)
    applicant_income: float = Field(..., gt=0)
    coapplicant_income: float = Field(default=0, ge=0)

    loan_amount: float = Field(..., gt=0)
    loan_term: int = Field(..., gt=0)

    loan_purpose: str

    credit_history: int = Field(..., ge=0, le=1)

    cibil_score: int = Field(..., ge=300, le=900)

    existing_loans: int = Field(default=0, ge=0)

    existing_debts: float = Field(default=0, ge=0)

    debt_to_income_ratio: float = Field(default=0, ge=0)

    property_area: str


# ==========================================
# Applicant Response Schema
# ==========================================
class ApplicantResponse(BaseModel):

    id: int
    user_id: int

    full_name: str

    age: int
    gender: str
    marital_status: str
    dependents: int

    education: str
    employment_type: str
    self_employed: str

    annual_income: float
    applicant_income: float
    coapplicant_income: float

    loan_amount: float
    loan_term: int

    loan_purpose: str

    credit_history: int
    cibil_score: int

    existing_loans: int
    existing_debts: float
    debt_to_income_ratio: float

    property_area: str

    created_at: datetime

    model_config = ConfigDict(from_attributes=True)