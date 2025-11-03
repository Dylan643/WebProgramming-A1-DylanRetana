// Dylan Retana (ID: 467710)
// LoginPage.jsx
// Very basic 'login' that checks username/password in memory
// Then navigates to Dashboard

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage({ onLogin }) {
  const nav = useNavigate();
  const [username, setUsername] = useState("dylanr");
  const [password, setPassword] = useState("pass123");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = onLogin(username, password);
    if (result.ok) {
      nav("/dashboard");
    } else {
      setError(result.message || "Login failed");
    }
  };

  return (
    <div className="form-box">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <div className="warning">{error}</div>}

        <button className="btn-primary" type="submit">
          Log In
        </button>
      </form>
    </div>
  );
}
