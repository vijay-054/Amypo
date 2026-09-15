import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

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
    <div className="login-page">
      <div className="login-container">

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <section className="login-left">

          <div>
            <div className="login-brand">
              <div className="login-brand-icon">
                +
              </div>

              <div className="login-brand-name">
                CareLink
              </div>
            </div>

            <div className="login-brand-subtitle">
              HEALTHCARE MANAGEMENT
            </div>

            <div className="login-left-content">

              <h1>
                <span>Your Health.</span>
                <span>Our Priority.</span>
              </h1>

              <p className="login-description">
                Connect with doctors, manage appointments,
                and take control of your healthcare journey
                with CareLink.
              </p>

              <div className="login-features">

                <div className="login-feature">
                  <div className="login-feature-icon">
                    ✓
                  </div>

                  <div className="login-feature-text">
                    <strong>
                      Easy Appointment Booking
                    </strong>

                    <span>
                      Find doctors and book appointments easily.
                    </span>
                  </div>
                </div>

                <div className="login-feature">
                  <div className="login-feature-icon">
                    ✓
                  </div>

                  <div className="login-feature-text">
                    <strong>
                      Secure Health Records
                    </strong>

                    <span>
                      Keep your healthcare information organized.
                    </span>
                  </div>
                </div>

                <div className="login-feature">
                  <div className="login-feature-icon">
                    ✓
                  </div>

                  <div className="login-feature-text">
                    <strong>
                      Stay Connected
                    </strong>

                    <span>
                      Stay connected with your healthcare team.
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </div>

          <div className="login-copyright">
            © 2026 CareLink Healthcare Management System
          </div>

        </section>


        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <section className="login-right">

          <div className="login-welcome">
            Welcome Back
          </div>

          <h2>
            Sign in to CareLink
          </h2>

          <p className="login-subtitle">
            Sign in to continue to your healthcare portal.
          </p>


          {/* ERROR */}

          {error && (
            <div className="login-error">
              {typeof error === "string"
                ? error
                : "Unable to sign in. Please check your credentials."}
            </div>
          )}


          {/* FORM */}

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            {/* EMAIL */}

            <div className="login-field">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="login-input-wrapper">

                <span className="login-input-icon">
                  @
                </span>

                <input
                  id="email"
                  type="email"
                  className="login-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  autoComplete="email"
                  required
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="login-field">

              <div className="login-password-row">

                <label htmlFor="password">
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    alert(
                      "Please contact your administrator to reset your password."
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
                  id="password"
                  type="password"
                  className="login-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  autoComplete="current-password"
                  required
                />

              </div>

            </div>


            {/* REMEMBER ME */}

            <div className="login-remember">

              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
              />

              <label htmlFor="rememberMe">
                Remember me
              </label>

            </div>


            {/* SIGN IN */}

            <button
              type="submit"
              className="login-button"
              disabled={isLoading}
            >
              {isLoading
                ? "Signing in..."
                : "Sign In →"}
            </button>

          </form>


          {/* REGISTER */}

          <div className="login-register">
            Don't have an account?{" "}
            <Link to="/register">
              Create an account
            </Link>
          </div>


          {/* SECURITY */}

          <div className="login-security">

            <div className="login-security-icon">
              🔒
            </div>

            <div>
              <strong>
                Secure & Private
              </strong>{" "}
              Your healthcare information is protected.
            </div>

          </div>

        </section>

      </div>
    </div>
  );
};

export default Login;