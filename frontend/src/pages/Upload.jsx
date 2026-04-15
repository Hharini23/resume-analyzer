import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";
import toast from "react-hot-toast";
import "../auth.css";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a file");
      return;
    }

    if (file.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);

      const res = await API.post("/resume/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setLoading(false);

      // ❌ If not resume → STOP here
      if (res.data.error) {
        toast.error(res.data.error);
        return;
      }

      // ✅ Save result
      localStorage.setItem("result", JSON.stringify(res.data));

      toast.success("Analysis completed 🚀");

      navigate("/result");

    } catch (err) {
      setLoading(false);
      console.error(err);
      toast.error("Upload failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1 className="title">Upload Resume</h1>
        <p className="subtitle">PDF only</p>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="input"
        />

        <button className="btn" onClick={handleUpload}>
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

      </div>
    </div>
  );
}