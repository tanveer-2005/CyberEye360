
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./assets/Auth.css";

const API_URL = import.meta.env.VITE_API_URL || "";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      setMessage("Login successful!");

      // Backend should set a secure HttpOnly session cookie.
      navigate("/dashboard");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        {/* LEFT SIDE */}

        <div className="auth-left">

          <div className="auth-brand">
            <div className="auth-brand-icon">◈</div>
            <h2>CyberEye <span>360</span></h2>
          </div>

          <div className="auth-left-content">

            <span className="auth-tag">
              INTELLIGENT SECURITY
            </span>

            <h1>
              Welcome Back to
              <span> CyberEye 360</span>
            </h1>

            <p>
              Access your centralized cybersecurity
              assessment platform and gain complete
              visibility into your security environment.
            </p>

            <div className="auth-security-points">

              <div>
                <span>✓</span>
                Intelligent Security Analysis
              </div>

              <div>
                <span>✓</span>
                Centralized Security Management
              </div>

              <div>
                <span>✓</span>
                Comprehensive Security Insights
              </div>

            </div>

          </div>

          <div className="auth-left-footer">
            CyberEye 360 — See Beyond Threats.
            Secure Every Angle.
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="auth-right">

          <div className="auth-form-container">

            <div className="auth-form-heading">
              <span>WELCOME BACK</span>
              <h2>Login to Your Account</h2>
              <p>
                Enter your registered email and password
                to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="auth-input-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-input-group">

                <label>Password</label>

                <div className="auth-password-wrapper">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              <div className="auth-forgot">
                <Link to="/forgot-password">
                  Forgot Password?
                </Link>
              </div>

              {error && (
                <div className="auth-error">
                  {error}
                </div>
              )}

              {message && (
                <div className="auth-success">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Login to CyberEye 360"}
              </button>

            </form>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <div className="auth-switch">
              Don't have an account?
              <Link to="/signup"> Create Account</Link>
            </div>

            <div className="auth-terms">
              By continuing, you agree to use CyberEye 360
              responsibly and only for authorized security
              assessments.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
