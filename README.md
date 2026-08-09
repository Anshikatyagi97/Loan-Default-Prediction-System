# LoanGuard AI — Loan Default Prediction System

LoanGuard AI is a full-stack loan risk assessment application that combines a **Machine Learning model with a FastAPI backend and React frontend**.

The idea behind the project is simple: instead of looking at individual financial values separately, the application takes an applicant's information, sends it to a trained ML model, and returns a loan-default risk prediction along with the estimated probability and model confidence.

The project also includes user authentication, protected dashboard access, and an interactive interface for submitting applicant details.

---

## What I Built

This project is divided into three main parts:

* **React frontend** — user interface and dashboard
* **FastAPI backend** — authentication, API handling and prediction service
* **Machine Learning layer** — trained Random Forest classifier for loan-default prediction

The application follows this basic flow:

```text
User
  │
  ▼
React Frontend
  │
  │ Login / Register
  ▼
FastAPI Backend
  │
  ├── Authentication
  │       └── Access Token
  │
  └── Prediction API
          │
          ▼
     Prediction Service
          │
          ▼
   Random Forest Model
          │
          ▼
 Prediction + Probability
          │
          ▼
    React Dashboard
```

---

# Main Features

### 1. User Registration

New users can create an account by providing:

* Full name
* Email
* Password

The registration request is handled by the FastAPI backend.

### 2. User Login

Registered users can log in using their email and password.

After successful authentication, the backend returns an access token. The frontend stores the token and uses it while accessing protected functionality.

### 3. Protected Dashboard

The dashboard is accessible only after authentication.

The frontend checks whether an authentication token exists before allowing access to the dashboard.

### 4. Loan Risk Assessment

The dashboard allows the user to enter applicant information such as:

* Annual income
* Loan amount
* Credit score
* Existing debt
* Age
* Number of dependents
* Employment years
* Employment type
* Loan term
* Home ownership

### 5. Machine Learning Prediction

The backend loads the trained model from:

```text
backend/ml/loan_default_model.pkl
```

The prediction service prepares the submitted applicant information as a Pandas DataFrame and passes it to the trained model.

The current prediction service uses a:

**Random Forest Classifier**

### 6. Risk Information

The prediction service returns information including:

* Prediction
* Default probability
* Confidence score
* Risk category
* Model name

For example, the response structure is:

```json
{
  "prediction": "No Default",
  "probability": 0.18,
  "confidence_score": 82.0,
  "risk_category": "Low",
  "model_name": "Random Forest Classifier"
}
```

### 7. Swagger API Documentation

FastAPI automatically provides interactive API documentation.

Once the backend is running, the API can be tested through:

```text
http://127.0.0.1:8000/docs
```

This was also useful during development for testing authentication and prediction APIs before connecting everything with the frontend.

---

# Tech Stack

## Frontend

* React
* Vite
* React Router
* Axios
* Lucide React
* CSS

## Backend

* Python
* FastAPI
* Uvicorn
* SQLAlchemy
* Pydantic
* SQLite
* JWT-based authentication

## Machine Learning

* Python
* Pandas
* Joblib
* Scikit-learn
* Random Forest Classifier

## Development Tools

* VS Code
* Git
* GitHub
* FastAPI Swagger UI

---

# Project Structure

```text
Loan-Default-Prediction-System/
│
├── backend/
│   │
│   ├── app/
│   │   ├── models/
│   │   │   ├── applicant.py
│   │   │   ├── prediction.py
│   │   │   └── user.py
│   │   │
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   └── prediction.py
│   │   │
│   │   ├── schemas/
│   │   │   ├── applicant.py
│   │   │   ├── prediction.py
│   │   │   └── user.py
│   │   │
│   │   ├── services/
│   │   │   ├── auth_service.py
│   │   │   └── prediction_service.py
│   │   │
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── dependencies.py
│   │   └── security.py
│   │
│   ├── ml/
│   │   ├── loan_default_model.pkl
│   │   └── train_model.py
│   │
│   ├── main.py
│   ├── requirements.txt
│   └── package-lock.json
│
├── frontend/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Loader.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PredictionCard.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── RiskChart.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── .gitignore
```

---

# How the Prediction Works

The prediction logic is handled inside:

```text
backend/app/services/prediction_service.py
```

The service first checks whether the trained model exists.

```text
loan_default_model.pkl
```

is loaded using Joblib.

The relevant applicant features are then converted into a Pandas DataFrame.

The model generates:

```text
Prediction
      +
Prediction Probability
      +
Confidence Score
      +
Risk Category
```

The risk category is calculated from the predicted default probability:

| Default Probability | Risk Category |
| ------------------- | ------------- |
| < 30%               | Low           |
| 30% – < 60%         | Medium        |
| ≥ 60%               | High          |

The confidence score is calculated using the higher probability between the default and no-default classes.

---

# Backend API

The main API areas are authentication and prediction.

## Authentication

### Register

```text
POST /auth/register
```

Used to create a new user account.

### Login

```text
POST /auth/login
```

Used to authenticate an existing user and obtain an access token.

---

## Prediction

```text
POST /prediction/
```

The prediction endpoint receives applicant information and returns the ML prediction.

The API is protected, so an authenticated request requires the access token.

---

# Example Applicant Data

A prediction request can contain applicant information such as:

```json
{
  "full_name": "Test User",
  "age": 32,
  "gender": "Male",
  "marital_status": "Married",
  "dependents": 2,
  "education": "Graduate",
  "employment_type": "Salaried",
  "self_employed": "No",
  "annual_income": 60000,
  "applicant_income": 60000,
  "coapplicant_income": 0,
  "loan_amount": 25000,
  "loan_term": 60,
  "loan_purpose": "Home",
  "credit_history": 1,
  "cibil_score": 720,
  "existing_loans": 1,
  "existing_debts": 5000,
  "debt_to_income_ratio": 0.25,
  "property_area": "Urban"
}
```

The exact fields accepted by the API are defined by the Pydantic schemas inside:

```text
backend/app/schemas/
```

---

# Running the Project Locally

## 1. Clone the repository

```bash
git clone https://github.com/Anshikatyagi97/Loan-Default-Prediction-System.git
```

```bash
cd Loan-Default-Prediction-System
```

---

# Backend Setup

Open a terminal inside the project directory.

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will run on:

```text
http://127.0.0.1:8000
```

Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

Open another terminal.

From the project root:

```bash
cd frontend
```

Install the Node dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

---

# Running the Complete Application

Both servers need to be running.

### Terminal 1 — Backend

```bash
cd backend
.venv\Scripts\activate
uvicorn main:app --reload
```

### Terminal 2 — Frontend

```bash
cd frontend
npm install
npm run dev
```

Then open the frontend URL shown by Vite.

The normal application flow is:

```text
Register
   ↓
Login
   ↓
Authentication Token
   ↓
Dashboard
   ↓
Enter Applicant Details
   ↓
Analyze Loan Risk
   ↓
FastAPI Prediction API
   ↓
Random Forest Model
   ↓
Risk Result
```

---

# API Testing with Swagger

Before testing through the React dashboard, the backend APIs can be tested directly through FastAPI Swagger.

Open:

```text
http://127.0.0.1:8000/docs
```

A typical testing sequence is:

### Step 1 — Register

Call:

```text
POST /auth/register
```

with a new user's details.

### Step 2 — Login

Call:

```text
POST /auth/login
```

with the registered email and password.

### Step 3 — Authorize

Use the generated access token in Swagger's **Authorize** option.

### Step 4 — Prediction

Call:

```text
POST /prediction/
```

with applicant information.

This makes it possible to verify the backend independently before testing the complete frontend-backend flow.

---

# Database

The backend uses **SQLite** for local data storage and SQLAlchemy for database interaction.

Database-related files are located in:

```text
backend/app/database.py
```

and the model definitions are inside:

```text
backend/app/models/
```

The project contains models for:

* Users
* Applicants
* Predictions

---

# Authentication Flow

The authentication flow is implemented on both the backend and frontend.

```text
User enters email + password
          ↓
React Login Page
          ↓
FastAPI Authentication API
          ↓
Credentials verified
          ↓
Access Token generated
          ↓
Token stored in browser
          ↓
Dashboard access
```

The frontend attaches the token to authenticated API requests using the Authorization header.

---

# Why I Built This Project

The main purpose of this project was to build something beyond a standalone ML notebook.

Instead of only training a model and checking its accuracy, I wanted to understand how an ML model can be connected to an actual application.

This project helped me work with:

* ML model integration
* REST APIs
* FastAPI
* React
* Authentication
* Database models
* API testing
* Frontend-backend communication
* Model prediction services
* Git and GitHub

The important part for me was connecting these different layers into one working application rather than treating the ML model separately.

---

# Project Highlights

* Full-stack ML application
* React + Vite frontend
* FastAPI backend
* Random Forest prediction model
* JWT-style token-based authentication flow
* Protected dashboard
* SQLite database
* SQLAlchemy ORM
* Pydantic request schemas
* Interactive Swagger API documentation
* Responsive dashboard UI
* Prediction probability and risk categorization
* Separate service layer for authentication and prediction

---

# Current Project Status

The project currently supports the core end-to-end workflow:

```text
User Registration
       ↓
User Login
       ↓
Authenticated Dashboard
       ↓
Applicant Data Input
       ↓
ML Prediction Request
       ↓
Risk Assessment Result
```

The repository is structured so that the frontend, backend, database layer and ML model can be developed independently while communicating through APIs.

---

# Future Improvements

Some improvements I would add in a future version:

* Better model evaluation and comparison
* More detailed model metrics
* Prediction history for each user
* Visual analytics for previous assessments
* Improved validation for applicant inputs
* Better explainability for individual predictions
* Deployment of frontend and backend
* Production database instead of local SQLite
* Automated testing and CI/CD
* Improved model monitoring

---

# Author

Anshika Tyagi

B.Tech — Computer Science & Engineering (AI & ML)

GitHub:
https://github.com/Anshikatyagi97

---

## Project Repository

**Loan-Default-Prediction-System**

https://github.com/Anshikatyagi97/Loan-Default-Prediction-System

---

## Note

This project is intended as a machine-learning-based risk assessment application for educational and development purposes. A prediction from the model should not be treated as a real-world financial decision by itself.

