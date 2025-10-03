import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import IncidentPage from "./IncidentPage";

const App = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <Router>
      <div
        style={{
          background: isDark ? "#0f172a" : "#f8fafc",
          color: isDark ? "#f8fafc" : "#0f172a",
          minHeight: "100vh",
          transition: "all 0.3s ease",
        }}
      >
        {/* Navbar */}
        <header
          style={{
            padding: "15px 30px",
            borderBottom: `2px solid ${isDark ? "#334155" : "#e2e8f0"}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <Link to="/" style={{ marginRight: "20px", textDecoration: "none", fontWeight: "bold", color: isDark ? "#38bdf8" : "#0f172a" }}>
              🏠 Home
            </Link>
            <Link to="/incidents" style={{ textDecoration: "none", fontWeight: "bold", color: isDark ? "#38bdf8" : "#0f172a" }}>
              📋 Incidents
            </Link>
          </div>
          <button
            onClick={toggleTheme}
            style={{
              background: isDark ? "#38bdf8" : "#0f172a",
              color: "#fff",
              border: "none",
              padding: "8px 15px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </header>

        {/* Routes */}
        <main style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/incidents" element={<IncidentPage isDark={isDark} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
