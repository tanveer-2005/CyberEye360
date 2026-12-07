
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./assets/Auth.css";

const API_URL = import.meta.env.VITE_API_URL || "";

function Signup() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess(false);

    if (
      formData.password !== formData.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {

      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setSuccess(true);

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
              JOIN OUR SECURITY ECOSYSTEM
            </span>

            <h1>
              Create Your
              <span> CyberEye 360</span> Account
            </h1>

            <p>
              Get started with an intelligent cybersecurity
              assessment platform designed to simplify
              security analysis and improve digital protection.
            </p>

            <div className="auth-security-points">

              <div>
                <span>✓</span>
                Multi-Layer Security Assessment
              </div>

              <div>
                <span>✓</span>
                AI-Powered Security Insights
              </div>

              <div>
                <span>✓</span>
                Centralized Security Dashboard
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

              <span>GET STARTED</span>

              <h2>Create an Account</h2>

              <p>
                Register using your email address to get started.
              </p>

            </div>

            {success ? (

              <div className="verification-success">

                <div className="verification-icon">
                  ✉
                </div>

                <h2>Verify Your Email</h2>

                <p>
                  Your registration was received successfully.
                  We have sent a verification link to:
                </p>

                <strong>{formData.email}</strong>

                <p>
                  Please check your inbox and click the
                  verification link to activate your account.
                  Also check your spam folder.
                </p>

                <Link
                  to="/login"
                  className="auth-submit-btn verification-login"
                >
                  Go to Login
                </Link>

              </div>

            ) : (

              <form onSubmit={handleSubmit}>

                <div className="auth-input-group">

                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />

                </div>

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
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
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

                <div className="auth-input-group">

                  <label>Confirm Password</label>

                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                </div>

                <div className="auth-password-hint">
                  Use at least 8 characters for your password.
                </div>

                {error && (
                  <div className="auth-error">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={loading}
                >
                  {loading
                    ? "Creating Account..."
                    : "Create Account"}
                </button>

              </form>

            )}

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <div className="auth-switch">
              Already have an account?
              <Link to="/login"> Login</Link>
            </div>

            <div className="auth-terms">
              By creating an account, you agree to use
              CyberEye 360 ethically and responsibly.
            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Signup;
