
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

function Register() {
  const [accountType, setAccountType] = useState("STUDENT");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Instructor application fields
  const [expertise, setExpertise] = useState("");
  const [experience, setExperience] = useState("");
  const [bio, setBio] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      alert("Please enter username and password!");
      return;
    }

    if (accountType === "INSTRUCTOR") {
      if (
        !expertise.trim() ||
        experience === "" ||
        !Number.isFinite(Number(experience)) ||
        Number(experience) < 0
      ) {
        alert("Please enter valid expertise and teaching experience!");
        return;
      }
    }

    try {
      setLoading(true);

      let res;

      if (accountType === "STUDENT") {

        // Student registration
        res = await api.post("/api/auth/register", {
          username: username.trim(),
          password
        });

        alert(res.data.message || "Student registration successful!");

      } else {

        // Instructor registration with application
        res = await api.post("/api/auth/instructor/register", {
          username: username.trim(),
          password,
          expertise: expertise.trim(),
          experience: Number(experience),
          bio: bio.trim()
        });

        alert(
          "Instructor registration submitted successfully!\n\n" +
          "Your application is now pending admin approval. " +
          "You can log in after your application is approved."
        );
      }

      navigate("/login");

    } catch (error) {

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.response?.data?.detail ||
        "Registration failed. Please try again.";

      alert(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>

      <h2 style={{ textAlign: "center" }}>
        Create LearnSphere Account
      </h2>

      <p style={{ textAlign: "center", color: "#64748b" }}>
        Join LearnSphere and start your learning journey.
      </p>

      <form onSubmit={register}>

        <label htmlFor="accountType">
          Register as:
        </label>

        <select
          id="accountType"
          value={accountType}
          onChange={(e) => setAccountType(e.target.value)}
          style={inputStyle}
          disabled={loading}
        >
          <option value="STUDENT">Student</option>
          <option value="INSTRUCTOR">Instructor</option>
        </select>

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
          autoComplete="new-password"
          disabled={loading}
          required
        />

        {/* Instructor application fields */}
        {accountType === "INSTRUCTOR" && (
          <>
            <h3>Instructor Information</h3>

            <label htmlFor="expertise">
              Teaching Expertise
            </label>

            <input
              id="expertise"
              type="text"
              placeholder="e.g. Java, Python"
              value={expertise}
              onChange={(e) => setExpertise(e.target.value)}
              style={inputStyle}
              disabled={loading}
              required
            />

            <label htmlFor="experience">
              Teaching Experience (Years)
            </label>

            <input
              id="experience"
              type="number"
              placeholder="Enter experience in years"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              style={inputStyle}
              min="0"
              step="any"
              disabled={loading}
              required
            />

            <label htmlFor="bio">
              About Yourself
            </label>

            <textarea
              id="bio"
              placeholder="Tell us about yourself and your teaching experience"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              style={{
                ...inputStyle,
                minHeight: "100px",
                resize: "vertical"
              }}
              disabled={loading}
            />

            <p style={noticeStyle}>
              Your instructor account requires admin approval
              before you can access instructor features.
            </p>
          </>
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
          {loading
            ? "Registering..."
            : accountType === "STUDENT"
              ? "Register as Student"
              : "Apply as Instructor"}
        </button>

      </form>

      {/* Explore courses without registration */}
      <Link
        to="/courses"
        style={exploreButtonStyle}
      >
        Explore Courses
      </Link>

      <p style={{ textAlign: "center", marginTop: "20px" }}>
        Already have an account?{" "}
        <Link to="/login">
          Login here
        </Link>
      </p>

    </div>
  );
}

const containerStyle = {
  maxWidth: "450px",
  margin: "40px auto",
  padding: "25px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  boxSizing: "border-box"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "8px",
  marginBottom: "12px",
  boxSizing: "border-box",
  border: "1px solid #ccc",
  borderRadius: "5px"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "5px",
  fontWeight: "bold",
  marginTop: "10px"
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

const noticeStyle = {
  color: "#b7791f",
  fontSize: "14px",
  backgroundColor: "#fffbeb",
  padding: "10px",
  borderRadius: "5px"
};

export default Register;
