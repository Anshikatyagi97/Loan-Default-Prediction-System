import { useState } from "react";
import axios from "axios";
import {
  ShieldCheck,
  LogOut,
  User,
  DollarSign,
  CreditCard,
  Home,
  CheckCircle,
  AlertTriangle,
  Briefcase,
  GraduationCap,
  Users,
  FileText,
  Activity,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    age: "",
    gender: "Female",
    marital_status: "Single",
    dependents: "",
    education: "Graduate",
    employment_type: "Salaried",
    self_employed: "No",
    annual_income: "",
    applicant_income: "",
    coapplicant_income: "0",
    loan_amount: "",
    loan_term: "",
    loan_purpose: "Personal",
    credit_history: "1",
    cibil_score: "",
    existing_loans: "0",
    existing_debts: "",
    debt_to_income_ratio: "",
    property_area: "Urban",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setResult(null);
    setError("");
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("token_type");
    navigate("/login");
  };

  const handlePredict = async (e) => {
    e.preventDefault();

    setError("");
    setResult(null);

    for (const [key, value] of Object.entries(form)) {
      if (value === "" || value === null || value === undefined) {
        setError("Please fill in all applicant details.");
        return;
      }
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("access_token");

      if (!token) {
        navigate("/login");
        return;
      }

      const payload = {
        full_name: form.full_name,
        age: Number(form.age),
        gender: form.gender,
        marital_status: form.marital_status,
        dependents: Number(form.dependents),
        education: form.education,
        employment_type: form.employment_type,
        self_employed: form.self_employed,
        annual_income: Number(form.annual_income),
        applicant_income: Number(form.applicant_income),
        coapplicant_income: Number(form.coapplicant_income),
        loan_amount: Number(form.loan_amount),
        loan_term: Number(form.loan_term),
        loan_purpose: form.loan_purpose,
        credit_history: Number(form.credit_history),
        cibil_score: Number(form.cibil_score),
        existing_loans: Number(form.existing_loans),
        existing_debts: Number(form.existing_debts),
        debt_to_income_ratio: Number(form.debt_to_income_ratio),
        property_area: form.property_area,
      };

      const response = await axios.post(
        "http://127.0.0.1:8000/prediction/",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setResult(response.data.prediction);

    } catch (err) {
      console.error("Prediction error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("token_type");
        navigate("/login");
        return;
      }

      if (err.response?.data?.detail) {
        setError(
          typeof err.response.data.detail === "string"
            ? err.response.data.detail
            : "Invalid applicant information."
        );
      } else {
        setError(
          "Prediction failed. Please make sure the backend is running."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const isRisk = result?.prediction === "Default";

  return (
    <div className="dashboard-page">

      {/* NAVBAR */}
      <header className="dashboard-navbar">

        <div className="brand-section">
          <div className="brand-icon">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h2>LoanGuard AI</h2>
            <span>Loan Risk Intelligence</span>
          </div>
        </div>

        <div className="navbar-actions">

          <div className="user-info">
            <User size={17} />
            <span>Loan Analyst</span>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </button>

        </div>

      </header>

      {/* MAIN */}
      <main className="dashboard-container">

        <section className="dashboard-heading">

          <div>
            <p className="eyebrow">
              AI POWERED RISK ASSESSMENT
            </p>

            <h1>
              Loan Default
              <span> Prediction</span>
            </h1>

            <p>
              Evaluate loan default probability using
              applicant financial, credit and demographic
              information.
            </p>
          </div>

        </section>

        <div className="dashboard-grid">

          {/* FORM CARD */}
          <section className="prediction-card">

            <div className="card-heading">

              <div className="heading-icon">
                <CreditCard size={21} />
              </div>

              <div>
                <h2>Applicant Information</h2>
                <p>
                  Enter accurate information for a reliable
                  risk assessment.
                </p>
              </div>

            </div>

            {error && (
              <div className="error-message">
                <AlertTriangle size={17} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handlePredict}>

              {/* BASIC INFORMATION */}
              <div className="form-section">

                <h3>
                  <User size={16} />
                  Basic Information
                </h3>

                <div className="form-grid">

                  <div className="form-group">
                    <label>Full Name</label>

                    <div className="input-wrapper">
                      <User size={17} />

                      <input
                        type="text"
                        name="full_name"
                        placeholder="Enter full name"
                        value={form.full_name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Age</label>

                    <div className="input-wrapper">
                      <User size={17} />

                      <input
                        type="number"
                        name="age"
                        min="18"
                        max="100"
                        placeholder="e.g. 28"
                        value={form.age}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Gender</label>

                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Marital Status</label>

                    <select
                      name="marital_status"
                      value={form.marital_status}
                      onChange={handleChange}
                    >
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                      <option value="Divorced">Divorced</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Dependents</label>

                    <div className="input-wrapper">
                      <Users size={17} />

                      <input
                        type="number"
                        name="dependents"
                        min="0"
                        placeholder="e.g. 2"
                        value={form.dependents}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Education</label>

                    <select
                      name="education"
                      value={form.education}
                      onChange={handleChange}
                    >
                      <option value="Graduate">Graduate</option>
                      <option value="Not Graduate">
                        Not Graduate
                      </option>
                    </select>
                  </div>

                </div>

              </div>

              {/* FINANCIAL INFORMATION */}
              <div className="form-section">

                <h3>
                  <DollarSign size={16} />
                  Financial Information
                </h3>

                <div className="form-grid">

                  <div className="form-group">
                    <label>Annual Income</label>

                    <div className="input-wrapper">
                      <DollarSign size={17} />

                      <input
                        type="number"
                        name="annual_income"
                        min="0"
                        placeholder="e.g. 600000"
                        value={form.annual_income}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Applicant Income</label>

                    <div className="input-wrapper">
                      <DollarSign size={17} />

                      <input
                        type="number"
                        name="applicant_income"
                        min="0"
                        placeholder="e.g. 50000"
                        value={form.applicant_income}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Co-applicant Income</label>

                    <div className="input-wrapper">
                      <DollarSign size={17} />

                      <input
                        type="number"
                        name="coapplicant_income"
                        min="0"
                        placeholder="e.g. 0"
                        value={form.coapplicant_income}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Existing Debts</label>

                    <div className="input-wrapper">
                      <DollarSign size={17} />

                      <input
                        type="number"
                        name="existing_debts"
                        min="0"
                        placeholder="e.g. 50000"
                        value={form.existing_debts}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Existing Loans</label>

                    <div className="input-wrapper">
                      <FileText size={17} />

                      <input
                        type="number"
                        name="existing_loans"
                        min="0"
                        placeholder="e.g. 1"
                        value={form.existing_loans}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Debt-to-Income Ratio</label>

                    <div className="input-wrapper">
                      <Activity size={17} />

                      <input
                        type="number"
                        name="debt_to_income_ratio"
                        min="0"
                        step="0.01"
                        placeholder="e.g. 0.25"
                        value={form.debt_to_income_ratio}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                </div>

              </div>

              {/* EMPLOYMENT */}
              <div className="form-section">

                <h3>
                  <Briefcase size={16} />
                  Employment Information
                </h3>

                <div className="form-grid">

                  <div className="form-group">
                    <label>Employment Type</label>

                    <select
                      name="employment_type"
                      value={form.employment_type}
                      onChange={handleChange}
                    >
                      <option value="Salaried">Salaried</option>
                      <option value="Self-employed">
                        Self-employed
                      </option>
                      <option value="Business">Business</option>
                      <option value="Unemployed">Unemployed</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Self Employed</label>

                    <select
                      name="self_employed"
                      value={form.self_employed}
                      onChange={handleChange}
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>

                </div>

              </div>

              {/* LOAN DETAILS */}
              <div className="form-section">

                <h3>
                  <CreditCard size={16} />
                  Loan Details
                </h3>

                <div className="form-grid">

                  <div className="form-group">
                    <label>Loan Amount</label>

                    <div className="input-wrapper">
                      <DollarSign size={17} />

                      <input
                        type="number"
                        name="loan_amount"
                        min="0"
                        placeholder="e.g. 300000"
                        value={form.loan_amount}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Loan Term (months)</label>

                    <div className="input-wrapper">
                      <CreditCard size={17} />

                      <input
                        type="number"
                        name="loan_term"
                        min="1"
                        placeholder="e.g. 360"
                        value={form.loan_term}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Loan Purpose</label>

                    <select
                      name="loan_purpose"
                      value={form.loan_purpose}
                      onChange={handleChange}
                    >
                      <option value="Personal">Personal</option>
                      <option value="Home">Home</option>
                      <option value="Education">Education</option>
                      <option value="Business">Business</option>
                      <option value="Vehicle">Vehicle</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Property Area</label>

                    <select
                      name="property_area"
                      value={form.property_area}
                      onChange={handleChange}
                    >
                      <option value="Urban">Urban</option>
                      <option value="Semiurban">Semiurban</option>
                      <option value="Rural">Rural</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Home Ownership</label>

                    <div className="input-wrapper">
                      <Home size={17} />

                      <select
                        name="property_area"
                        value={form.property_area}
                        onChange={handleChange}
                      >
                        <option value="Urban">Urban</option>
                        <option value="Semiurban">Semiurban</option>
                        <option value="Rural">Rural</option>
                      </select>
                    </div>
                  </div>

                </div>

              </div>

              {/* CREDIT */}
              <div className="form-section">

                <h3>
                  <CreditCard size={16} />
                  Credit Information
                </h3>

                <div className="form-grid">

                  <div className="form-group">
                    <label>CIBIL Score</label>

                    <div className="input-wrapper">
                      <CreditCard size={17} />

                      <input
                        type="number"
                        name="cibil_score"
                        min="300"
                        max="900"
                        placeholder="e.g. 750"
                        value={form.cibil_score}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Credit History</label>

                    <select
                      name="credit_history"
                      value={form.credit_history}
                      onChange={handleChange}
                    >
                      <option value="1">Good / Available</option>
                      <option value="0">Poor / Not Available</option>
                    </select>
                  </div>

                </div>

              </div>

              <button
                type="submit"
                className="predict-button"
                disabled={loading}
              >
                {loading ? (
                  "Analyzing Applicant..."
                ) : (
                  <>
                    Analyze Loan Risk
                    <Activity size={18} />
                  </>
                )}
              </button>

            </form>

          </section>

          {/* RESULT CARD */}
          <aside className="result-card">

            {!result ? (

              <div className="empty-result">

                <div className="result-icon">
                  <ShieldCheck size={34} />
                </div>

                <p className="result-label">
                  AI RISK ANALYSIS
                </p>

                <h2>Risk Assessment</h2>

                <p>
                  Complete the applicant form and analyze
                  the application to generate an AI-powered
                  risk assessment.
                </p>

                <div className="result-features">

                  <div>
                    <CheckCircle size={17} />
                    Credit risk analysis
                  </div>

                  <div>
                    <CheckCircle size={17} />
                    Financial assessment
                  </div>

                  <div>
                    <CheckCircle size={17} />
                    Random Forest prediction
                  </div>

                </div>

              </div>

            ) : (

              <div className="result-content">

                <div className="result-top">
                  <span>ASSESSMENT RESULT</span>
                </div>

                <div
                  className={`result-status ${
                    isRisk ? "risk-result" : "safe-result"
                  }`}
                >

                  {isRisk ? (
                    <AlertTriangle size={34} />
                  ) : (
                    <CheckCircle size={34} />
                  )}

                  <div>
                    <span>Prediction</span>

                    <h2>
                      {result.prediction}
                    </h2>
                  </div>

                </div>

                <div className="risk-category">
                  <span>Risk Category</span>

                  <strong>
                    {result.risk_category}
                  </strong>
                </div>

                <div className="probability-box">
                  <span>Default Probability</span>

                  <strong>
                    {(result.probability * 100).toFixed(1)}%
                  </strong>
                </div>

                <div className="probability-box">
                  <span>Model Confidence</span>

                  <strong>
                    {result.confidence_score.toFixed(1)}%
                  </strong>
                </div>

                <div className="model-box">
                  <span>Model Used</span>
                  <strong>{result.model_name}</strong>
                </div>

                <div className="assessment-note">
                  <ShieldCheck size={18} />

                  <p>
                    This assessment is generated by the
                    LoanGuard AI predictive model using the
                    submitted applicant information.
                  </p>
                </div>

              </div>

            )}

          </aside>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;