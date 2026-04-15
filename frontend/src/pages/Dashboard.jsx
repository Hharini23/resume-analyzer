import { useNavigate } from "react-router-dom";
import "../auth.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1 className="title">
          Welcome {user?.name || "User"} 👋
        </h1>

        <p className="subtitle">AI Resume Analyzer Dashboard</p>

        <div className="card-grid">

          <div className="feature-card" onClick={() => navigate("/instructions")}>
            📘
            <h3>Resume Tips</h3>
            <p>Learn how to build strong resumes</p>
          </div>

          <div className="feature-card" onClick={() => navigate("/upload")}>
            📤
            <h3>Upload Resume</h3>
            <p>Analyze your resume instantly</p>
          </div>

          <div className="feature-card" onClick={() => navigate("/result")}>
            📊
            <h3>View Results</h3>
            <p>Check ATS score & suggestions</p>
          </div>

        </div>

      </div>

    </div>
  );
}