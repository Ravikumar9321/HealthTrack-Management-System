import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import AiChatbot from "../Components/AiChatbot";

function Register() {
  const [role, setRole] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    specialization: "",
    schedule: "",
    gender: "",
    contact: "",
    medicalHistory: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegister = async () => {
    if (loading) return;

    if (!role) {
      setError("Please select Doctor or Patient");
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password
    ) {
      setError("Please fill in all required fields");
      return;
    }

    if (
      role === "doctor" &&
      (!formData.specialization.trim() ||
        !formData.schedule.trim())
    ) {
      setError("Please enter specialization and schedule");
      return;
    }

    if (role === "patient" && !formData.contact.trim()) {
      setError("Please enter your contact number");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const endpoint =
        role === "doctor"
          ? "doctor-register"
          : "patient-register";

      const response = await api.post(
        `/api/auth/${endpoint}`,
        formData
      );

      setSuccess(
        response.data.message || "Registered successfully"
      );

      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Registration Card */}
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>

        {/* Role Selection */}
        <div style={styles.roleButtons}>
          <button
            type="button"
            style={
              role === "doctor"
                ? styles.activeButton
                : styles.button
            }
            onClick={() => setRole("doctor")}
          >
            Register Doctor
          </button>

          <button
            type="button"
            style={
              role === "patient"
                ? styles.activeButton
                : styles.button
            }
            onClick={() => setRole("patient")}
          >
            Register Patient
          </button>
        </div>

        {/* Common Fields */}
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
          required
        />

        {/* Doctor Fields */}
        {role === "doctor" && (
          <>
            <input
              type="text"
              name="specialization"
              placeholder="Specialization"
              value={formData.specialization}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="text"
              name="schedule"
              placeholder="Schedule (e.g. Mon-Fri 09:00-17:00)"
              value={formData.schedule}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </>
        )}

        {/* Patient Fields */}
        {role === "patient" && (
          <>
            <input
              type="text"
              name="gender"
              placeholder="Gender"
              value={formData.gender}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              type="text"
              name="contact"
              placeholder="Contact (10 digits)"
              value={formData.contact}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <textarea
              name="medicalHistory"
              placeholder="Medical History"
              value={formData.medicalHistory}
              onChange={handleChange}
              style={styles.input}
            />
          </>
        )}

        {/* Register Button */}
        <button
          type="button"
          style={styles.button}
          disabled={loading}
          onClick={handleRegister}
        >
          {loading ? "⏳ Registering..." : "Register"}
        </button>

        {error && (
          <p style={styles.errorMsg} role="alert">
            {error}
          </p>
        )}

        {success && (
          <p style={styles.successMsg} role="status">
            {success}
          </p>
        )}
      </div>

      {/* Floating AI Assistant */}
      <div style={styles.chatbotWrapper}>
        {showChatbot && (
          <div
            style={styles.chatbotPopup}
            role="dialog"
            aria-label="HTMS AI Assistant"
          >
            <AiChatbot />
          </div>
        )}

        <button
          type="button"
          style={styles.chatbotButton}
          onClick={() =>
            setShowChatbot((prev) => !prev)
          }
          aria-expanded={showChatbot}
          aria-label={
            showChatbot
              ? "Close AI Assistant"
              : "Open AI Assistant"
          }
        >
          {showChatbot ? "✕" : "🤖 AI Assistant"}
        </button>
      </div>
    </div>
  );
}

export default Register;

// All styles remain inside Register.jsx
const styles = {
  container: {
    minHeight: "100dvh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    boxSizing: "border-box",
  },

  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    width: "350px",
    maxWidth: "100%",
    boxSizing: "border-box",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
    fontSize: "24px",
    fontWeight: "600",
    color: "#333",
  },

  roleButtons: {
    display: "flex",
    gap: "5px",
    marginBottom: "15px",
  },

  button: {
    padding: "12px",
    background:
      "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    margin: "5px",
  },

  activeButton: {
    padding: "12px",
    background: "#185a9d",
    color: "#ffffff",
    border: "2px solid #43cea2",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    margin: "5px",
  },

  input: {
    display: "block",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
    width: "100%",
    boxSizing: "border-box",
    marginBottom: "10px",
    fontFamily: "Arial, sans-serif",
  },

  errorMsg: {
    color: "#e74c3c",
    marginTop: "10px",
    fontWeight: "600",
  },

  successMsg: {
    color: "#27ae60",
    marginTop: "10px",
    fontWeight: "600",
  },

  chatbotWrapper: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 9999,
  },

  chatbotPopup: {
    position: "absolute",
    bottom: "70px",
    right: 0,
    width: "380px",
    height: "480px",
    maxWidth: "calc(100vw - 40px)",
    maxHeight: "calc(100dvh - 110px)",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
    overflow: "hidden",
  },

  chatbotButton: {
    padding: "14px 20px",
    borderRadius: "30px",
    background: "#185a9d",
    color: "#ffffff",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  },
};