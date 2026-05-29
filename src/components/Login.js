import React, { useState } from "react";

import "../styles/login.css";

import Dashboard from "../pages/Dashboard";

import {
  FiUser,
  FiLock,
  FiUsers,
  FiHome,
  FiCheckCircle,
  FiEye,
  FiEyeOff
} from "react-icons/fi";

function Login() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleLogin = () => {

    const validEmail =
      "admin@matrimony.com";

    const validPassword =
      "Adityabalu10@";

    if (
      email === validEmail &&
      password === validPassword
    ) {

      setIsLoggedIn(true);

      setError("");

    } else {

      setError(
        "Invalid email or password"
      );
    }
  };

  /* OPEN DASHBOARD */

  if (isLoggedIn) {

    return <Dashboard />;

  }

  return (

    <div className="main-container">

      {/* LEFT PANEL */}

      <div className="left-panel">

        <div className="logo-box">

          <img
            src="https://admin.annapurnavivahavedika.com/logo.png"
            alt="logo"
            className="logo"
          />

        </div>

        <p className="portal-text">

          Admin Dashboard -
          Staff & Franchise
          Management Portal

        </p>

        <div className="feature-card">

          <div className="icon">
            <FiUsers />
          </div>

          <div>

            <h3>
              Staff Management
            </h3>

            <p>
              Manage team members
              and permissions
            </p>

          </div>

        </div>

        <div className="feature-card">

          <div className="icon">
            <FiHome />
          </div>

          <div>

            <h3>
              Franchise Control
            </h3>

            <p>
              Monitor branch performance
              and operations
            </p>

          </div>

        </div>

        <div className="feature-card">

          <div className="icon">
            <FiCheckCircle />
          </div>

          <div>

            <h3>
              Customer Insights
            </h3>

            <p>
              Track and manage customer
              relationships
            </p>

          </div>

        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="right-panel">

        <div className="login-card">

          <h2>
            Admin Sign In
          </h2>

          <p className="subtitle">

            Access the management dashboard

          </p>

          {/* EMAIL */}

          <div className="input-group">

            <label>

              <span className="required">
                *
              </span>

              Email

            </label>

            <div className="input-box">

              <FiUser className="input-icon" />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div className="input-group">

            <label>

              <span className="required">
                *
              </span>

              Password

            </label>

            <div className="input-box password-wrapper">

              <FiLock className="input-icon" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

              <span
                className="eye-icon"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >

                {showPassword ? (
                  <FiEyeOff />
                ) : (
                  <FiEye />
                )}

              </span>

            </div>

            {/* PASSWORD RULES */}

            <div className="password-rules">

              <p className={
                /[A-Z]/.test(password)
                  ? "valid"
                  : "invalid"
              }>
                ✔ Uppercase Letter
              </p>

              <p className={
                /[a-z]/.test(password)
                  ? "valid"
                  : "invalid"
              }>
                ✔ Lowercase Letter
              </p>

              <p className={
                /[0-9]/.test(password)
                  ? "valid"
                  : "invalid"
              }>
                ✔ Number
              </p>

              <p className={
                /[^A-Za-z0-9]/.test(password)
                  ? "valid"
                  : "invalid"
              }>
                ✔ Special Character
              </p>

            </div>

          </div>

          {/* ERROR */}

          {error && (

            <p className="error-text">
              {error}
            </p>

          )}

          {/* BUTTON */}

          <button
            className="login-btn"
            onClick={handleLogin}
          >

            Sign In to Dashboard

          </button>

          <div className="info-box">

            <span>🛡</span>

            <p>
              This is a secure admin portal.
              All activities are logged
              and monitored.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;