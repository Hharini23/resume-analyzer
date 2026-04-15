import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";
import toast from "react-hot-toast";
import "../auth.css";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Signup function
  const signup = async () => {
    if (!form.name || !form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await API.post("/auth/signup", form);

      toast.success("Signup successful 🎉");

      // Redirect to login
      navigate("/login");

    } catch (err) {
      console.error(err);

      if (err.response) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Server error");
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1 className="title">Create Account</h1>
        <p className="subtitle">Join ResumeAI</p>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={form.name}
          onChange={handleChange}
          className="input"
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          className="input"
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          className="input"
        />

        {/* Button */}
        <button className="btn" onClick={signup}>
          Sign Up
        </button>

        {/* Switch to Login */}
        <p className="switch">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>
            Login
          </span>
        </p>

      </div>
    </div>
  );
}