import "../auth.css";

export default function Instructions() {
  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1 className="title">Resume Tips</h1>

        <ul style={{ textAlign: "left", marginTop: "15px" }}>
          <li>✔ Keep resume 1–2 pages</li>
          <li>✔ Use professional format</li>
          <li>✔ Add strong summary</li>
          <li>✔ Highlight skills clearly</li>
          <li>✔ Include real projects</li>
          <li>✔ Add GitHub / LinkedIn links</li>
          <li>✔ Use action verbs (Developed, Built)</li>
          <li>✔ Avoid spelling mistakes</li>
          <li>✔ Customize for each job</li>
        </ul>

      </div>

    </div>
  );
}