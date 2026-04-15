import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Instructions from "./pages/Instructions"; // ✅ ADD THIS
import { Toaster } from "react-hot-toast";
import Result from "./pages/Result";


export default function App() {
  return (
    <BrowserRouter>

      {/* Global Toast */}
      <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/result" element={<Result />} />
        {/* 📘 Instructions Page */}
        <Route path="/instructions" element={<Instructions />} />

        {/* 📤 Upload Resume Page */}
        <Route path="/upload" element={<Upload />} />

      </Routes>

    </BrowserRouter>
  );
}