
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";

function Navbar() {
  const { user, role, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const dashboardPaths = {
    ROLE_STUDENT: "/student/dashboard",
    ROLE_INSTRUCTOR: "/instructor/dashboard",
    ROLE_ADMIN: "/admin/dashboard"
  };

  const dashboardPath = dashboardPaths[role] || "/courses";

  const handleNavigation = () => {
    setMenuOpen(false);
  };

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (refreshToken) {
        await api.post("/api/auth/logout", {
          refreshToken
        });
      }
    } catch (error) {
      console.error("Backend logout request failed:", error);
    } finally {
      logout();
      setLoggingOut(false);
      setMenuOpen(false);

      navigate("/login", { replace: true });
    }
  };

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#2563eb" : "#334155",
    textDecoration: "none",
    fontWeight: isActive ? "700" : "500",
    padding: "8px 10px",
    borderRadius: "5px",
    backgroundColor: isActive ? "#eff6ff" : "transparent"
  });

  return (
    <nav style={navStyle}>

      {/* Brand */}
      <NavLink
        to={dashboardPath}
        style={{
          textDecoration: "none",
          color: "#2563eb"
        }}
        onClick={handleNavigation}
      >
        <h2 style={{ margin: 0 }}>
          LearnSphere
        </h2>
      </NavLink>

      {/* Mobile menu button */}
      <button
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((previous) => !previous)}
        style={menuButtonStyle}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation links */}
      <div
        className={`learnsphere-navigation ${menuOpen ? "menu-open" : ""}`}
        style={navigationStyle}
      >

        {/* Dashboard */}
        {isAuthenticated && (
          <NavLink
            to={dashboardPath}
            style={linkStyle}
            onClick={handleNavigation}
          >
            Dashboard
          </NavLink>
        )}

        {/* Public course browsing - available to everyone */}
        <NavLink
          to="/courses"
          style={linkStyle}
          onClick={handleNavigation}
        >
          Browse Courses
        </NavLink>

        {/* Student Navigation */}
        {role === "ROLE_STUDENT" && (
          <NavLink
            to="/my-courses"
            style={linkStyle}
            onClick={handleNavigation}
          >
            My Learning
          </NavLink>
        )}

        {/* Instructor Navigation */}
        {role === "ROLE_INSTRUCTOR" && (
          <>
            <NavLink
              to="/instructor/courses"
              style={linkStyle}
              onClick={handleNavigation}
            >
              My Teaching Courses
            </NavLink>

            <NavLink
              to="/add-course"
              style={linkStyle}
              onClick={handleNavigation}
            >
              Add Course
            </NavLink>
          </>
        )}

        {/* Admin Navigation */}
        {role === "ROLE_ADMIN" && (
          <>
            <NavLink
              to="/admin/users"
              style={linkStyle}
              onClick={handleNavigation}
            >
              Manage Users
            </NavLink>

            <NavLink
              to="/admin/courses"
              style={linkStyle}
              onClick={handleNavigation}
            >
              Manage Courses
            </NavLink>

            <NavLink
              to="/admin/instructor-applications"
              style={linkStyle}
              onClick={handleNavigation}
            >
              Instructor Applications
            </NavLink>
          </>
        )}

      </div>

      {/* User information and logout */}
      <div style={userSectionStyle}>

        {isAuthenticated ? (
          <>
            <span style={userTextStyle}>
              {user?.username} ({role?.replace("ROLE_", "")})
            </span>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              style={{
                ...logoutButtonStyle,
                opacity: loggingOut ? 0.7 : 1,
                cursor: loggingOut ? "not-allowed" : "pointer"
              }}
            >
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            style={loginButtonStyle}
            onClick={handleNavigation}
          >
            Login
          </NavLink>
        )}

      </div>

    </nav>
  );
}

const navStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "15px",
  padding: "15px 25px",
  backgroundColor: "#f8fafc",
  borderBottom: "1px solid #ddd",
  position: "relative",
  zIndex: 100
};

const navigationStyle = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "8px"
};

const userSectionStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px"
};

const userTextStyle = {
  fontSize: "14px",
  color: "#334155"
};

const logoutButtonStyle = {
  padding: "8px 15px",
  backgroundColor: "#dc2626",
  color: "white",
  border: "none",
  borderRadius: "5px",
  fontWeight: "bold"
};

const loginButtonStyle = {
  padding: "8px 15px",
  backgroundColor: "#2563eb",
  color: "white",
  textDecoration: "none",
  borderRadius: "5px",
  fontWeight: "600"
};

const menuButtonStyle = {
  display: "none",
  padding: "7px 12px",
  fontSize: "20px",
  cursor: "pointer",
  backgroundColor: "transparent",
  border: "1px solid #ccc",
  borderRadius: "5px"
};

export default Navbar;
