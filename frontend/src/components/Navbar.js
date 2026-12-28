
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";

function Navbar() {
  const { user, role, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (refreshToken) {
        await api.post("/api/auth/logout", { refreshToken });
      }
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      logout();
      navigate("/login", { replace: true });
    }
  };

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#2563eb" : "#333",
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "500",
    marginRight: "20px"
  });

  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "15px",
      padding: "18px 25px",
      backgroundColor: "#f8fafc",
      borderBottom: "1px solid #ddd"
    }}>
      <h2 style={{ margin: 0, color: "#2563eb" }}>
        LearnSphere
      </h2>

      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
        <NavLink to="/" end style={linkStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/courses" style={linkStyle}>
          Browse Courses
        </NavLink>

        <NavLink to="/my-courses" style={linkStyle}>
          My Courses
        </NavLink>

        {["ROLE_INSTRUCTOR", "ROLE_ADMIN"].includes(role) && (
          <NavLink to="/add-course" style={linkStyle}>
            Add Course
          </NavLink>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {isAuthenticated && (
          <>
            <span>
              {user?.username} ({role?.replace("ROLE_", "")})
            </span>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
