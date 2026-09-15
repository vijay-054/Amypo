import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "PATIENT",
  });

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
      setError("Please create a password.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      /*
       * Register API
       *
       * Change this URL only if your backend uses a different
       * registration endpoint.
       */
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

      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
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
    <div className="register-page">

      {/* LEFT SIDE */}
      <section className="register-left">

        <div className="register-brand">
          <div className="register-logo">
            <span>+</span>
          </div>

          <div>
            <h1>CareLink</h1>
            <p>HEALTHCARE MANAGEMENT</p>
          </div>
        </div>

        <div className="register-left-content">
          <span className="register-eyebrow">
            CARELINK HEALTHCARE
          </span>

          <h2>
            Your Health.
            <br />
            Our Priority.
          </h2>

          <p className="register-description">
            Create your CareLink account and take control of
            your healthcare journey.
          </p>

          <div className="register-features">

            <div className="register-feature">
              <div className="feature-icon">✓</div>
              <div>
                <strong>Easy Appointment Booking</strong>
                <span>
                  Find doctors and book appointments easily.
                </span>
              </div>
            </div>

            <div className="register-feature">
              <div className="feature-icon">✓</div>
              <div>
                <strong>Secure Health Records</strong>
                <span>
                  Keep your healthcare information organized.
                </span>
              </div>
            </div>

            <div className="register-feature">
              <div className="feature-icon">✓</div>
              <div>
                <strong>Stay Connected</strong>
                <span>
                  Stay connected with your healthcare team.
                </span>
              </div>
            </div>

          </div>
        </div>

        <div className="register-footer">
          © 2026 CareLink Healthcare Management System
        </div>

      </section>


      {/* RIGHT SIDE */}
      <section className="register-right">

        <div className="register-card">

          <div className="register-card-logo">
            <div className="small-logo">
              <span>+</span>
            </div>

            <span>CareLink</span>
          </div>

          <div className="register-header">

            <span className="register-welcome">
              JOIN CARELINK
            </span>

            <h2>Create your account</h2>

            <p>
              Register to manage your healthcare journey securely.
            </p>

          </div>


          {error && (
            <div className="register-message register-error">
              {error}
            </div>
          )}

          {success && (
            <div className="register-message register-success">
              {success}
            </div>
          )}


          <form
            className="register-form"
            onSubmit={handleSubmit}
          >

            {/* FULL NAME */}
            <div className="register-field">

              <label htmlFor="fullName">
                Full Name
                <span>*</span>
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  👤
                </span>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                />

              </div>

            </div>


            {/* EMAIL */}
            <div className="register-field">

              <label htmlFor="email">
                Email Address
                <span>*</span>
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  ✉
                </span>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                />

              </div>

            </div>


            {/* PASSWORD */}
            <div className="register-field">

              <label htmlFor="password">
                Password
                <span>*</span>
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                />

              </div>

              <small className="password-hint">
                Use at least 6 characters.
              </small>

            </div>


            {/* ROLE */}
            <div className="register-field">

              <label htmlFor="role">
                Register As
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  🩺
                </span>

                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="PATIENT">
                    Patient
                  </option>

                  <option value="DOCTOR">
                    Doctor
                  </option>
                </select>

              </div>

            </div>


            {/* BUTTON */}
            <button
              type="submit"
              className="register-button"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="button-spinner"></span>
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <span>→</span>
                </>
              )}
            </button>

          </form>


          {/* LOGIN */}
          <div className="register-login">

            <span>
              Already have an account?
            </span>

            <Link to="/login">
              Sign in
            </Link>

          </div>


          {/* SECURITY */}
          <div className="register-security">

            <div className="security-icon">
              🔒
            </div>

            <div>
              <strong>Secure & Private</strong>

              <span>
                Your healthcare information is protected.
              </span>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Register;