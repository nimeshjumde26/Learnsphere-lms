
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const { login: setAuthenticatedUser } = useAuth();

  const login = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim() || !password) {
      setError("Please enter username and password.");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/api/auth/login", {
        username: username.trim(),
        password
      });

      const {
        id,
        username: loggedInUsername,
        accessToken,
        refreshToken
      } = res.data;

      if (!accessToken || !refreshToken) {
        throw new Error("Invalid authentication response.");
      }

      // Store authentication tokens.
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      // Update global authentication state.
      const authenticatedUser = setAuthenticatedUser({
        id,
        username: loggedInUsername
      });

      // Dashboard based on user role.
      const dashboardPaths = {
        ROLE_STUDENT: "/student/dashboard",
        ROLE_INSTRUCTOR: "/instructor/dashboard",
        ROLE_ADMIN: "/admin/dashboard"
      };

      const dashboardPath =
        dashboardPaths[authenticatedUser.role];

      if (!dashboardPath) {
        throw new Error("Invalid user role. Please contact support.");
      }

      // Return to originally requested route when available.
      const requestedPath = location.state?.from;

      const isSafeInternalPath =
        requestedPath?.pathname?.startsWith("/") &&
        !requestedPath.pathname.startsWith("//");

      const destination = isSafeInternalPath
        ? requestedPath.pathname +
          (requestedPath.search || "") +
          (requestedPath.hash || "")
        : dashboardPath;

      navigate(destination, { replace: true });

    } catch (error) {

      const status = error.response?.status;

      const serverMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "";

      if (status === 403 && serverMessage) {
        setError(serverMessage);
      } else if (status === 401) {
        setError("Invalid username or password.");
      } else {
        console.error("Login error:", error);

        setError(
          serverMessage ||
          error.message ||
          "Login failed. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>

      <h2 style={{ textAlign: "center" }}>
        Welcome Back to LearnSphere
      </h2>

      <p style={{ textAlign: "center", color: "#666" }}>
        Login to continue learning and teaching.
      </p>

      <form onSubmit={login}>

        <label htmlFor="username">
          Username
        </label>

        <input
          id="username"
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
          autoComplete="username"
          disabled={loading}
          required
        />

        <label htmlFor="password">
          Password
        </label>

        <input
          id="password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
          autoComplete="current-password"
          disabled={loading}
          required
        />

        {error && (
          <p style={errorStyle} role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            ...buttonStyle,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

      {/* Explore Courses without login */}
      <Link
        to="/courses"
        style={exploreButtonStyle}
      >
        Explore Courses
      </Link>

      <p style={{ textAlign: "center", marginTop: "20px" }}>
        Don't have an account?{" "}
        <Link to="/register">
          Register here
        </Link>
      </p>

    </div>
  );
}

const containerStyle = {
  maxWidth: "400px",
  margin: "50px auto",
  padding: "25px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  boxSizing: "border-box"
};

const inputStyle = {
  width: "100%",
  padding: "11px",
  marginTop: "8px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "5px",
  fontWeight: "bold"
};

const exploreButtonStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  backgroundColor: "#eff6ff",
  color: "#2563eb",
  border: "1px solid #2563eb",
  borderRadius: "5px",
  fontWeight: "bold",
  textAlign: "center",
  textDecoration: "none",
  boxSizing: "border-box"
};

const errorStyle = {
  color: "#dc2626",
  backgroundColor: "#fee2e2",
  padding: "10px",
  borderRadius: "5px",
  fontSize: "14px"
};

export default Login;
