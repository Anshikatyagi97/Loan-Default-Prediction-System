import os
import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "loan_default_model.pkl")


# Sample training data
data = {
    "cibil_score": [
        820, 780, 760, 740, 720,
        700, 680, 650, 620, 580,
        550, 520, 500, 480, 450,
        800, 770, 730, 690, 600
    ],
    "annual_income": [
        1200000, 1000000, 900000, 850000, 800000,
        750000, 650000, 600000, 500000, 450000,
        400000, 350000, 300000, 280000, 250000,
        1100000, 950000, 700000, 550000, 420000
    ],
    "debt_to_income_ratio": [
        15, 18, 20, 22, 25,
        28, 30, 32, 35, 40,
        42, 45, 48, 50, 55,
        17, 21, 27, 34, 44
    ],
    "credit_history": [
        1, 1, 1, 1, 1,
        1, 1, 1, 1, 0,
        0, 0, 0, 0, 0,
        1, 1, 1, 0, 0
    ],
    "default": [
        0, 0, 0, 0, 0,
        0, 0, 0, 0, 1,
        1, 1, 1, 1, 1,
        0, 0, 0, 1, 1
    ]
}


df = pd.DataFrame(data)

X = df[
    [
        "cibil_score",
        "annual_income",
        "debt_to_income_ratio",
        "credit_history"
    ]
]

y = df["default"]


X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


model = Pipeline(
    [
        ("scaler", StandardScaler()),
        (
            "classifier",
            RandomForestClassifier(
                n_estimators=100,
                random_state=42
            )
        )
    ]
)


model.fit(X_train, y_train)


joblib.dump(model, MODEL_PATH)

print("Model trained successfully.")
print(f"Model saved at: {MODEL_PATH}")