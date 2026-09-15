import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, reset } from "../store/slices/authSlice";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isError, error } = useSelector(
    (state) => state.auth || {}
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ================================
     RESET AUTH STATE
  ================================= */

  useEffect(() => {
    dispatch(reset());

    return () => {
      dispatch(reset());
    };
  }, [dispatch]);

  /* ================================
     REDIRECT AFTER LOGIN
  ================================= */

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  /* ================================
     SUBMIT LOGIN
  ================================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!password) {
      alert("Please enter your password.");
      return;
    }

    try {
      await dispatch(
        login({
          email: email.trim(),
          password,
        })
      ).unwrap();
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div className="login-page">

      {/* LEFT SIDE */}
      <div className="login-left">

        <div className="login-brand">
          <div className="login-brand-icon">+</div>
          <span>CareLink</span>
        </div>

        <div className="login-left-content">

          <span className="login-eyebrow">
            HEALTHCARE MANAGEMENT
          </span>

          <h1>
            Your Health.
            <br />
            <span>Our Priority.</span>
          </h1>

          <p>
            Connect with doctors, manage appointments,
            and take control of your healthcare journey
            with CareLink.
          </p>

          <div className="login-features">

            <div className="login-feature">
              <div className="feature-icon">✓</div>
              <div>
                <strong>Easy Appointment Booking</strong>
                <span>
                  Find doctors and book appointments easily.
                </span>
              </div>
            </div>

            <div className="login-feature">
              <div className="feature-icon">✓</div>
              <div>
                <strong>Secure Health Records</strong>
                <span>
                  Keep your healthcare information organized.
                </span>
              </div>
            </div>

            <div className="login-feature">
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

        <div className="login-left-footer">
          © 2026 CareLink Healthcare Management System
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">

        <div className="login-card">

          <div className="login-card-header">

            <div className="login-mobile-logo">
              <div className="login-brand-icon">+</div>
              <span>CareLink</span>
            </div>

            <h2>Welcome Back</h2>

            <p>
              Sign in to continue to your healthcare portal.
            </p>

          </div>

          {/* ERROR */}
          {isError && (
            <div className="login-error">
              <strong>Login failed</strong>
              <span>
                {typeof error === "string"
                  ? error
                  : "Invalid email or password. Please try again."}
              </span>
            </div>
          )}

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            {/* EMAIL */}
            <div className="login-form-group">

              <label htmlFor="login-email">
                Email Address
              </label>

              <div className="login-input-wrapper">

                <span className="login-input-icon">
                  @
                </span>

                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  autoComplete="email"
                  disabled={isLoading}
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div className="login-form-group">

              <div className="login-label-row">

                <label htmlFor="login-password">
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    alert(
                      "Please contact the administrator to reset your password."
                    )
                  }
                >
                  Forgot Password?
                </button>

              </div>

              <div className="login-input-wrapper">

                <span className="login-input-icon">
                  •
                </span>

                <input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  autoComplete="current-password"
                  disabled={isLoading}
                />

              </div>

            </div>

            {/* REMEMBER */}
            <div className="login-options">

              <label className="remember-me">

                <input
                  type="checkbox"
                  id="remember-me"
                />

                <span>
                  Remember me
                </span>

              </label>

            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="login-submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="login-spinner" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <span className="login-arrow">
                    →
                  </span>
                </>
              )}
            </button>

          </form>

          {/* REGISTER */}
          <div className="login-register">

            <span>
              Don't have an account?
            </span>

            <Link to="/register">
              Create an account
            </Link>

          </div>

          {/* DEMO INFORMATION */}
          <div className="login-security">

            <div className="security-icon">
              🔒
            </div>

            <div>
              <strong>Secure &amp; Private</strong>
              <span>
                Your healthcare information is protected.
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;