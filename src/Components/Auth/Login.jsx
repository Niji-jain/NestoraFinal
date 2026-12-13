
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import "./Login.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");

    const result = login(email.trim(), password);

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    alert("Login successful!");
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
<div className="auth-brand">
  <div className="nestora-mark">
    <span className="mark-left"></span>
    <span className="mark-right"></span>
  </div>

  <span className="logo-text">
    Nestora
  </span>
</div>
        <h1>Welcome Back!</h1>

        <p className="auth-subtitle">
          Login to continue designing your dream space.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {message && (
            <p className="auth-error">{message}</p>
          )}

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>

      </div>

      <div className="auth-image-section">
        <img
          src="/images/nestora-room.jpg"
          alt="Beautiful Nestora living room"
        />
      </div>
    </div>
  );
};

export default Login;
