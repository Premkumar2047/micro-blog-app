
import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import HomePage from "./HomePage";
import AdminPage from "./AdminPage";
import "./App.css";

const AUTH_URL = "http://localhost:5050/api/admin";

// Login Page Component
function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${AUTH_URL}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      setPassword("");
      onLogin();

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "80vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "24px",
      background: "#f1f5f9"
    }}>

      <div style={{
        background: "white",
        width: "100%",
        maxWidth: "420px",
        borderRadius: "20px",
        padding: "32px",
        border: "1px solid #e2e8f0",
        boxShadow: "0 12px 40px rgba(15,23,42,0.08)"
      }}>

        <div style={{
          textAlign: "center",
          marginBottom: "28px"
        }}>

          <div style={{
            background: "#4f46e5",
            color: "white",
            borderRadius: "16px",
            width: "64px",
            height: "64px",
            display: "grid",
            placeItems: "center",
            fontSize: "30px",
            margin: "0 auto 16px"
          }}>
            🔐
          </div>

          <h1 style={{ color: "#0f172a" }}>
            Admin Login
          </h1>

          <p style={{
            color: "#64748b",
            marginTop: "8px"
          }}>
            Sign in to manage Dev Pulse.
          </p>

        </div>

        {error && (
          <div style={{
            background: "#fef2f2",
            color: "#dc2626",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "16px"
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          <div className="form-row">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                border: "none",
                background: "none",
                color: "#4f46e5",
                cursor: "pointer",
                marginTop: "8px"
              }}
            >
              {showPassword ? "Hide password" : "Show password"}
            </button>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary-action"
            style={{
              width: "100%",
              marginTop: "10px"
            }}
          >
            {loading ? "Signing in..." : "🔐 Sign In"}
          </button>

        </form>

        <div style={{
          textAlign: "center",
          marginTop: "24px"
        }}>
          <Link to="/" style={{ color: "#4f46e5" }}>
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

// Main Application
export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    fetch(`${AUTH_URL}/session`, {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        setAuthenticated(data.authenticated === true);
      })
      .catch(() => setAuthenticated(false))
      .finally(() => setChecking(false));
  }, []);

  const logout = async () => {
    try {
      const res = await fetch(`${AUTH_URL}/logout`, {
        method: "POST",
        credentials: "include"
      });

      if (!res.ok) {
        throw new Error("Logout failed. Please try again.");
      }

      setAuthenticated(false);
      setLogoutError("");
    } catch (err) {
      setLogoutError(err.message);
    }
  };

  return (
    <BrowserRouter>
      <div className="app-wrapper">

        <header className="navbar">
          <div className="nav-inner">

            <Link to="/" className="logo">
              <div className="logo-icon">⚡</div>
              Dev<span>Pulse</span>
            </Link>

            <div className="nav-actions">

              <Link to="/" className="nav-link">
                Home
              </Link>

              <Link to="/admin" className="btn-admin">
                🔐 Admin Portal
              </Link>

              {authenticated && (
                <button
                  onClick={logout}
                  style={{
                    background: "#dc2626",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px 16px",
                    cursor: "pointer"
                  }}
                >
                  Logout
                </button>
              )}

            </div>

          </div>
        </header>

        {logoutError && (
          <p role="alert" style={{
            color: "#dc2626",
            textAlign: "center"
          }}>
            {logoutError}
          </p>
        )}

        <main>
          <Routes>

            <Route path="/" element={<HomePage />} />

            <Route
              path="/admin"
              element={
                checking ? (
                  <p style={{
                    textAlign: "center",
                    padding: "40px"
                  }}>
                    Checking session...
                  </p>
                ) : authenticated ? (
                  <AdminPage
                    onUnauthorized={() =>
                      setAuthenticated(false)
                    }
                  />
                ) : (
                  <LoginPage
                    onLogin={() => setAuthenticated(true)}
                  />
                )
              }
            />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}
