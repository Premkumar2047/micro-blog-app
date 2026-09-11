import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./HomePage";
import AdminPage from "./AdminPage";
import "./App.css";

export default function App() {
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
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/admin" className="btn-admin">
                <span>🔐</span> Admin Portal
              </Link>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}