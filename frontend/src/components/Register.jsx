import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Stethoscope,
  HeartPulse,
  Eye,
  EyeOff,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  UserCheck,
} from "lucide-react";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "PATIENT",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleRoleSelect = (role) => {
    setFormData((prev) => ({
      ...prev,
      role,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!formData.password) {
      setError("Please create a secure password.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.fullName,
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password,
            role: formData.role,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Registration failed. Please try again."
        );
      }

      setSuccess("Account registered successfully! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(
        err.message ||
          "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-register-page">
      {/* Floating Ambient Light Orbs */}
      <div className="ambient-background">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      <div className="register-card-container">
        {/* LEFT SIDE: SHOWCASE */}
        <section className="register-showcase-panel">
          <div className="showcase-top">
            <div className="register-brand">
              <div className="brand-icon-pod">
                <HeartPulse size={24} />
              </div>
              <div>
                <span className="brand-title">CareLink</span>
                <span className="brand-badge">Healthcare 3.0</span>
              </div>
            </div>

            <div className="showcase-hero">
              <div className="hero-tag">
                <Sparkles size={14} />
                <span>Join the Care Network</span>
              </div>
              <h1>
                Your Health Journey
                <span className="gradient-text"> Starts Here.</span>
              </h1>
              <p className="hero-description">
                Create your verified CareLink account to connect with top
                medical specialists, securely manage your records, and book instant
                consultations.
              </p>
            </div>

            <div className="showcase-features">
              <div className="showcase-feature-item">
                <div className="feature-icon-pod cyan">
                  <UserCheck size={18} />
                </div>
                <div>
                  <strong>Unified Patient & Doctor Portals</strong>
                  <span>Personalized interfaces tailored to your specific healthcare needs.</span>
                </div>
              </div>

              <div className="showcase-feature-item">
                <div className="feature-icon-pod emerald">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <strong>Private & Certified</strong>
                  <span>Highest level of data protection and medical privacy compliance.</span>
                </div>
              </div>

              <div className="showcase-feature-item">
                <div className="feature-icon-pod indigo">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <strong>Instant Appointment Confirmation</strong>
                  <span>Direct slot booking with zero waiting or manual approval lag.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-bottom">
            <div className="security-badge">
              <ShieldCheck size={16} />
              <span>Certified Healthcare Security Protocol</span>
            </div>
            <div className="showcase-copyright">
              © 2026 CareLink Technologies. All rights reserved.
            </div>
          </div>
        </section>

        {/* RIGHT SIDE: GLASS FORM */}
        <section className="register-form-panel">
          <div className="form-header">
            <span className="welcome-label">CREATE ACCOUNT</span>
            <h2>Join CareLink Today</h2>
            <p>Select your account type and fill in your details</p>
          </div>

          {/* ERROR & SUCCESS NOTIFICATIONS */}
          {error && (
            <div className="register-alert-banner error">
              <AlertCircle size={17} />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="register-alert-banner success">
              <CheckCircle2 size={17} />
              <span>{success}</span>
            </div>
          )}

          {/* ROLE SELECTOR */}
          <div className="role-selector-container">
            <label className="role-label">Registering as:</label>
            <div className="role-pill-group">
              <button
                type="button"
                className={`role-pill-btn ${
                  formData.role === "PATIENT" ? "active" : ""
                }`}
                onClick={() => handleRoleSelect("PATIENT")}
              >
                <User size={16} />
                <span>Patient</span>
              </button>

              <button
                type="button"
                className={`role-pill-btn ${
                  formData.role === "DOCTOR" ? "active" : ""
                }`}
                onClick={() => handleRoleSelect("DOCTOR")}
              >
                <Stethoscope size={16} />
                <span>Doctor / Specialist</span>
              </button>
            </div>
          </div>

          {/* FORM */}
          <form className="glass-register-form" onSubmit={handleSubmit}>
            {/* FULL NAME */}
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <div className="glass-input-wrapper">
                <User size={18} className="input-leading-icon" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className="glass-input"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="glass-input-wrapper">
                <Mail size={18} className="input-leading-icon" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="glass-input"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <label htmlFor="password">Create Password</label>
              <div className="glass-input-wrapper">
                <Lock size={18} className="input-leading-icon" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="glass-input"
                  placeholder="Min. 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="toggle-password-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="submit-register-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="btn-spinner" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Complete Registration</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* LOGIN PROMPT */}
          <div className="form-footer">
            <span>Already have an account?</span>
            <Link to="/login" className="login-link">
              Sign In
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;