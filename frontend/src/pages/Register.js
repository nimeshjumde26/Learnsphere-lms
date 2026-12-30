
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
      if (!expertise.trim() || experience === "" || Number(experience) < 0) {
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
    <div style={{
      maxWidth: "450px",
      margin: "40px auto",
      padding: "25px",
      border: "1px solid #ddd",
      borderRadius: "10px"
    }}>
      <h2 style={{ textAlign: "center" }}>
        Create LearnSphere Account
      </h2>

      <form onSubmit={register}>

        <label>Register as:</label>

        <select
          value={accountType}
          onChange={(e) => setAccountType(e.target.value)}
          style={inputStyle}
          disabled={loading}
        >
          <option value="STUDENT">Student</option>
          <option value="INSTRUCTOR">Instructor</option>
        </select>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
          required
        />

        {accountType === "INSTRUCTOR" && (
          <>
            <h3>Instructor Information</h3>

            <input
              type="text"
              placeholder="Teaching Expertise (e.g. Java, Python)"
              value={expertise}
              onChange={(e) => setExpertise(e.target.value)}
              style={inputStyle}
              required
            />

            <input
              type="number"
              placeholder="Teaching Experience (Years)"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              style={inputStyle}
              min="0"
              required
            />

            <textarea
              placeholder="Tell us about yourself and your teaching experience"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              style={{
                ...inputStyle,
                minHeight: "100px",
                resize: "vertical"
              }}
            />

            <p style={{ color: "#b7791f", fontSize: "14px" }}>
              Your instructor account requires admin approval
              before you can access instructor features.
            </p>
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: "10px"
          }}
        >
          {loading
            ? "Registering..."
            : accountType === "STUDENT"
              ? "Register as Student"
              : "Apply as Instructor"}
        </button>

      </form>

      <p style={{ textAlign: "center", marginTop: "20px" }}>
        Already have an account?{" "}
        <span
          onClick={() => navigate("/login")}
          style={{ color: "blue", cursor: "pointer" }}
        >
          Login here
        </span>
      </p>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "12px",
  boxSizing: "border-box",
  border: "1px solid #ccc",
  borderRadius: "5px"
};

export default Register;
