import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Calendar,
  FileText,
  HeartPulse,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { login } from "../store/slices/authSlice";
import "./Login.css";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, error } = useSelector(
    (state) => state.auth || {}
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      return;
    }

    try {
      const result = await dispatch(
        login({
          email: email.trim(),
          password,
          rememberMe,
        })
      );

      if (login.fulfilled.match(result)) {
        const user = result.payload?.user || result.payload;

        const role =
          user?.role ||
          user?.userRole ||
          user?.roleName ||
          user?.authority ||
          user?.authorities?.[0]?.authority ||
          user?.authorities?.[0];

        const normalizedRole = String(role || "")
          .replace("ROLE_", "")
          .toUpperCase();

        if (
          normalizedRole === "ADMIN" ||
          normalizedRole === "CLINIC_ADMIN"
        ) {
          navigate("/admin-dashboard");
        } else if (normalizedRole === "DOCTOR") {
          navigate("/doctor-dashboard");
        } else {
          navigate("/patient-dashboard");
        }
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <div className="glass-login-page">
      {/* Floating Ambient Light Orbs */}
      <div className="ambient-background">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      <div className="login-card-container">
        {/* LEFT SIDE: SHOWCASE */}
        <section className="login-showcase-panel">
          <div className="showcase-top">
            <div className="login-brand">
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
                <span>Next-Gen Healthcare</span>
              </div>
              <h1>
                Your Health.
                <span className="gradient-text"> Elevated.</span>
              </h1>
              <p className="hero-description">
                Experience seamless healthcare with real-time consultations,
                smart health records, and effortless doctor appointments.
              </p>
            </div>

            <div className="showcase-features">
              <div className="showcase-feature-item">
                <div className="feature-icon-pod cyan">
                  <Calendar size={18} />
                </div>
                <div>
                  <strong>Instant Smart Booking</strong>
                  <span>Schedule in-person or video visits in seconds.</span>
                </div>
              </div>

              <div className="showcase-feature-item">
                <div className="feature-icon-pod emerald">
                  <FileText size={18} />
                </div>
                <div>
                  <strong>Encrypted Health Vault</strong>
                  <span>Your medical history and prescriptions, securely synced.</span>
                </div>
              </div>

              <div className="showcase-feature-item">
                <div className="feature-icon-pod indigo">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <strong>Direct Doctor Connect</strong>
                  <span>Stay in touch with verified specialists anytime.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-bottom">
            <div className="security-badge">
              <ShieldCheck size={16} />
              <span>HIPAA Compliant & End-to-End Encrypted</span>
            </div>
            <div className="showcase-copyright">
              © 2026 CareLink Technologies. All rights reserved.
            </div>
          </div>
        </section>

        {/* RIGHT SIDE: GLASS FORM */}
        <section className="login-form-panel">
          <div className="form-header">
            <span className="welcome-label">WELCOME BACK</span>
            <h2>Sign in to CareLink</h2>
            <p>Access your personal healthcare portal</p>
          </div>

          {/* ERROR NOTIFICATION */}
          {error && (
            <div className="login-error-banner">
              <AlertCircle size={17} />
              <span>
                {typeof error === "string"
                  ? error
                  : "Unable to sign in. Please verify your credentials."}
              </span>
            </div>
          )}

          {/* FORM */}
          <form className="glass-login-form" onSubmit={handleSubmit}>
            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="glass-input-wrapper">
                <Mail size={18} className="input-leading-icon" />
                <input
                  id="email"
                  type="email"
                  className="glass-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <div className="label-row">
                <label htmlFor="password">Password</label>
                <button
                  type="button"
                  className="forgot-link"
                  onClick={() =>
                    alert(
                      "Please reach out to your clinic administrator to reset your credentials."
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>
              <div className="glass-input-wrapper">
                <Lock size={18} className="input-leading-icon" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="glass-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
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

            {/* REMEMBER ME */}
            <div className="form-extras">
              <label className="checkbox-container">
                <input
                  id="rememberMe"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="custom-checkbox" />
                <span className="checkbox-text">Keep me signed in</span>
              </label>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="submit-login-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="btn-spinner" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* REGISTER PROMPT */}
          <div className="form-footer">
            <span>New to CareLink?</span>
            <Link to="/register" className="register-link">
              Create an account
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;