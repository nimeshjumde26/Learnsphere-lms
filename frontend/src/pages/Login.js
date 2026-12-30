
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const { login: setAuthenticatedUser } = useAuth();

  const login = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/api/auth/login", {
        username: username.trim(),
        password
      });

      // Store access token
      localStorage.setItem("accessToken", res.data.accessToken);

      // Store refresh token
      localStorage.setItem("refreshToken", res.data.refreshToken);

      // Store safe user information
      const user = {
        id: res.data.id,
        username: res.data.username
      };

      // Update authentication state
      const authenticatedUser = setAuthenticatedUser(user);

      // Role-based dashboard navigation
      const dashboardPaths = {
        ROLE_STUDENT: "/student/dashboard",
        ROLE_INSTRUCTOR: "/instructor/dashboard",
        ROLE_ADMIN: "/admin/dashboard"
      };

      const dashboardPath =
        dashboardPaths[authenticatedUser.role] || "/";

      alert("Login successful!");

      navigate(dashboardPath, { replace: true });

    } catch (error) {
      const status = error.response?.status;

      const serverMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "";

      if (status === 403 && serverMessage) {
        alert(serverMessage);
      } else if (status === 401) {
        alert("Invalid username or password");
      } else {
        console.error("Login error:", error);
        alert(serverMessage || "Login failed. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <form onSubmit={login}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Don't have an account?{" "}
        <span
          onClick={() => navigate("/register")}
          style={{ color: "blue", cursor: "pointer" }}
        >
          Register here
        </span>
      </p>
    </div>
  );
}

export default Login;
