import React, { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { login, reset } from "../store/slices/authSlice";

import "./Login.css";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isLoading, isError, isSuccess, message } =
    useSelector((state) => state.auth || {});

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    dispatch(reset());

    return () => {
      dispatch(reset());
    };
  }, [dispatch]);

  useEffect(() => {
    if (!user) return;

    const role = String(
      user.role ||
      user.userRole ||
      user.roleName ||
      user.authority ||
      ""
    )
      .replace(/^ROLE_/i, "")
      .toUpperCase();

    if (role === "DOCTOR") {
      navigate("/doctor-dashboard", { replace: true });
    } else if (
      role === "ADMIN" ||
      role === "CLINIC_ADMIN"
    ) {
      navigate("/admin-dashboard", { replace: true });
    } else {
      navigate("/patient-dashboard", { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      return;
    }

    dispatch(
      login({
        email: email.trim(),
        password,
      })
    );
  };

  return (
    <div className="login-page">

      <div className="login-shell">

        <section className="login-info-panel">

          <div className="login-brand">
            <div className="login-brand-icon">+</div>
            <span>CareLink</span>
          </div>

          <div className="login-info-content">

            <span className="login-eyebrow">
              HEALTHCARE MADE SIMPLE
            </span>

            <h1>
              Your health.
              <br />
              <span>Our care.</span>
            </h1>

            <p>
              Manage appointments, connect with doctors,
              and keep your healthcare journey organized
              in one secure place.
            </p>

            <div className="login-feature-list">

              <div className="login-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <strong>Easy appointments</strong>
                  <span>
                    Find doctors and book suitable time slots.
                  </span>
                </div>
              </div>

              <div className="login-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <strong>Secure healthcare</strong>
                  <span>
                    Your healthcare information stays protected.
                  </span>
                </div>
              </div>

              <div className="login-feature">
                <div className="feature-icon">✓</div>
                <div>
                  <strong>Connected care</strong>
                  <span>
                    Stay connected with your healthcare team.
                  </span>
                </div>
              </div>

            </div>
          </div>

          <div className="login-info-footer">
            © {new Date().getFullYear()} CareLink
          </div>

        </section>

        <section className="login-form-panel">

          <div className="login-form-wrapper">

            <div className="mobile-login-brand">
              <div className="login-brand-icon">+</div>
              <span>CareLink</span>
            </div>

            <div className="login-form-heading">

              <span className="form-eyebrow">
                WELCOME BACK
              </span>

              <h2>Sign in to CareLink</h2>

              <p>
                Enter your details to access your healthcare portal.
              </p>

            </div>

            {isError && message && (
              <div className="login-error">
                <strong>Login failed</strong>
                <span>{message}</span>
              </div>
            )}

            {isSuccess && (
              <div className="login-success">
                Login successful. Redirecting...
              </div>
            )}

            <form
              className="login-form"
              onSubmit={handleSubmit}
            >

              <div className="form-group">

                <label htmlFor="email">
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  autoComplete="email"
                  required
                />

              </div>

              <div className="form-group">

                <div className="password-label-row">
                  <label htmlFor="password">
                    Password
                  </label>

                  <button
                    type="button"
                    className="forgot-button"
                    onClick={() =>
                      alert(
                        "Please contact your administrator to reset your password."
                      )
                    }
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="password-input-wrapper">

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword((value) => !value)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={isLoading}
              >
                {isLoading
                  ? "Signing in..."
                  : "Sign In"}
              </button>

            </form>

            <div className="login-register">

              <span>
                Don't have an account?
              </span>

              <Link to="/register">
                Create an account
              </Link>

            </div>

            <div className="login-security">
              <span>🔒</span>
              <span>
                Secure & protected healthcare portal
              </span>
            </div>

          </div>

        </section>

      </div>

    </div>
  );
};

export default Login;