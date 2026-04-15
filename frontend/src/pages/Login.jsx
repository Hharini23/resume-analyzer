// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../auth.css";

// export default function Login() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const login = () => {
//     alert("Login clicked (connect API here)");
//     navigate("/dashboard");
//   };

//   return (
//     <div className="auth-container">

//       <div className="auth-card">

//         <h1 className="title">ResumeAI</h1>
//         <p className="subtitle">Welcome Back</p>

//         <input
//           name="email"
//           placeholder="Email"
//           onChange={handleChange}
//           className="input"
//         />

//         <input
//           name="password"
//           type="password"
//           placeholder="Password"
//           onChange={handleChange}
//           className="input"
//         />

//         <button className="btn" onClick={login}>
//           Login
//         </button>

//         <p className="switch">
//           Don’t have an account?{" "}
//           <span onClick={() => navigate("/signup")}>Sign up</span>
//         </p>

//       </div>

//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";
import toast from "react-hot-toast";
import "../auth.css";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const login = async () => {
    if (!form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await API.post("/auth/login", form);

      // ✅ Save token + user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success(`Welcome ${res.data.user.name} 🚀`);

      // ✅ Redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1 className="title">ResumeAI</h1>
        <p className="subtitle">Login to your account</p>

        {/* EMAIL */}
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
          className="input"
        />

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          className="input"
        />

        {/* LOGIN BUTTON */}
        <button className="btn" onClick={login}>
          Login
        </button>

        {/* SWITCH TO SIGNUP */}
        <p className="switch">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/signup")}>
            Sign up
          </span>
        </p>

      </div>

    </div>
  );
}