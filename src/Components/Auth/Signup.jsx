
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import "./Signup.css";

const Signup = () => {

  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters!");
      return;
    }

    const result = signup(
      name.trim(),
      email.trim(),
      password
    );

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    alert("Account created successfully!");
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



      <h1>Create Account</h1>

      <p className="auth-subtitle">
        Start designing your dream space with Nestora.
      </p>

      <form onSubmit={handleSignup}>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {message && (
          <p className="auth-error">{message}</p>
        )}

        <button type="submit" className="auth-btn">
          Create Account
        </button>

      </form>

      <p className="auth-switch">
        Already have an account?
        <Link to="/login"> Login</Link>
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

export default Signup;
