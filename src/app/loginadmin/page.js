"use client";

import { useState } from "react";
import { login } from "../actions/auth";
import "./login.css";

export default function LoginAdmin() {
  const [error, setError] = useState("");

  const handleSubmit = async (formData) => {
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card glass-panel">
        <h1>Admin Login</h1>
        <p>Silakan masukkan password untuk mengelola The Wariso.</p>
        
        <form action={handleSubmit} className="login-form">
          <input 
            type="password" 
            name="password" 
            placeholder="Password Rahasia" 
            className="login-input"
            required 
          />
          {error && <p className="login-error">{error}</p>}
          <button type="submit" className="btn-primary login-btn">Masuk</button>
        </form>
      </div>
    </div>
  );
}
