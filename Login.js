import React from "react";
import "../styles/login.css";
import { FiUser, FiLock,  FiUsers, FiHome, FiCheckCircle } from "react-icons/fi";

function App() {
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
          Admin Dashboard - Staff & Franchise Management Portal
        </p>

        <div className="feature-card">

  <div className="icon">
    <FiUsers />
  </div>

  <div>
    <h3>Staff Management</h3>
    <p>Manage team members and permissions</p>
  </div>

</div>

<div className="feature-card">

  <div className="icon">
    <FiHome />
  </div>

  <div>
    <h3>Franchise Control</h3>
    <p>Monitor branch performance and operations</p>
  </div>

</div>

<div className="feature-card">

  <div className="icon">
    <FiCheckCircle />
  </div>

  <div>
    <h3>Customer Insights</h3>
    <p>Track and manage customer relationships</p>
  </div>

</div>

        {/* Background circles */}
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>
        <div className="circle circle3"></div>
        <div className="circle circle4"></div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">

        <div className="login-card">

          <h2>Admin Sign In</h2>

          <p className="subtitle">
            Access the management dashboard
          </p>

          <div className="input-group">

  <label>
    <span className="required">*</span> Email
  </label>

  <div className="input-box">
    <FiUser className="input-icon" />

    <input
      type="email"
      placeholder="Enter your email"
    />
  </div>

</div>

<div className="input-group">

  <label>
    <span className="required">*</span> Password
  </label>

  <div className="input-box">
    <FiLock className="input-icon" />

    <input
      type="password"
      placeholder="Enter your password"
    />
  </div>

</div>

          <button className="login-btn">
            Sign In to Dashboard
          </button>

          <div className="info-box">
            <span>🛡</span>

            <p>
              This is a secure admin portal. All activities are
              logged and monitored.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;