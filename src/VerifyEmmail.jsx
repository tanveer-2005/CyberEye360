
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./Auth.css";

const API_URL = import.meta.env.VITE_API_URL || "";

function VerifyEmail() {

  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");

  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState(
    "Verifying your email address..."
  );

  useEffect(() => {

    const verifyEmail = async () => {

      if (!token) {
        setStatus("error");
        setMessage("Verification token is missing.");
        return;
      }

      try {

        const response = await fetch(
          `${API_URL}/api/auth/verify-email?token=${encodeURIComponent(token)}`,
          {
            method: "GET",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Email verification failed."
          );
        }

        setStatus("success");
        setMessage(
          data.message || "Your email has been verified successfully."
        );

      } catch (error) {

        setStatus("error");
        setMessage(error.message);

      }

    };

    verifyEmail();

  }, [token]);

  return (

    <div className="auth-page">

      <div className="verification-page">

        <div className="auth-brand verification-brand">
          <div className="auth-brand-icon">◈</div>
          <h2>CyberEye <span>360</span></h2>
        </div>

        {status === "loading" && (

          <div className="verification-content">

            <div className="verification-icon loading-icon">
              ↻
            </div>

            <h2>Verifying Your Email</h2>

            <p>{message}</p>

          </div>

        )}

        {status === "success" && (

          <div className="verification-content">

            <div className="verification-icon success-icon">
              ✓
            </div>

            <h2>Email Verified Successfully!</h2>

            <p>{message}</p>

            <Link
              to="/login"
              className="auth-submit-btn verification-login"
            >
              Continue to Login
            </Link>

          </div>

        )}

        {status === "error" && (

          <div className="verification-content">

            <div className="verification-icon error-icon">
              !
            </div>

            <h2>Verification Failed</h2>

            <p>{message}</p>

            <Link
              to="/login"
              className="auth-submit-btn verification-login"
            >
              Back to Login
            </Link>

          </div>

        )}

      </div>

    </div>

  );
}

export default VerifyEmail;
