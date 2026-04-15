import { useNavigate } from "react-router-dom";
import "../auth.css";

export default function Result() {
  const navigate = useNavigate();
  const data = JSON.parse(localStorage.getItem("result"));

  if (!data) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2>No result found</h2>
          <button className="btn" onClick={() => navigate("/upload")}>
            Upload Resume
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* SCORE */}
        <h1 className="title">ATS Score</h1>

        <h2 className="score-circle">{data.score}%</h2>

        {/* PROGRESS BAR */}
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${data.score}%` }}
          ></div>
        </div>

        <p className="subtitle">{data.level}</p>

        {/* EXPERIENCE */}
        <h3 className="section-title">Experience Level</h3>
        <p className="text">{data.experienceLevel}</p>

        {/* KEYWORD MATCH */}
        <h3 className="section-title">Keyword Match</h3>
        <p className="text">{data.keywordScore}%</p>

        {/* SECTIONS */}
        <h3 className="section-title">Sections Check</h3>
        <ul className="list">
          <li>Education: {data.sections.education ? "✔" : "❌"}</li>
          <li>Experience: {data.sections.experience ? "✔" : "❌"}</li>
          <li>Projects: {data.sections.projects ? "✔" : "❌"}</li>
          <li>Skills: {data.sections.skills ? "✔" : "❌"}</li>
        </ul>

        {/* SKILLS */}
        <h3 className="section-title">Skills Found</h3>
        <p className="text">
          {data.skills?.length ? data.skills.join(", ") : "None"}
        </p>

        {/* MISSING */}
        <h3 className="section-title">Missing Skills</h3>
        <p className="text">{data.missingSkills?.join(", ")}</p>

        {/* IMPROVEMENTS */}
        <h3 className="section-title">Improvements</h3>
        <ul className="list">
          {data.improvements?.map((i, idx) => (
            <li key={idx}>✔ {i}</li>
          ))}
        </ul>

        {/* SUGGESTIONS */}
        <h3 className="section-title">Suggestions</h3>
        <ul className="list">
          {data.suggestions?.map((s, i) => (
            <li key={i}>✔ {s}</li>
          ))}
        </ul>

        {/* BUTTON */}
        <button
          className="btn"
          style={{ marginTop: "15px" }}
          onClick={() => navigate("/upload")}
        >
          Analyze Another Resume
        </button>

      </div>
    </div>
  );
}