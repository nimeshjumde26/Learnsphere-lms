
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api/api";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const navigate = useNavigate();

  // Fetch courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get("/api/courses");
        setCourses(res.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load courses. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Enroll function
  const enroll = async (courseId) => {
    if (!userId) {
      alert("Please login first ❗");
      navigate("/login");
      return;
    }

    try {
      await api.post(`/api/enrollments/${courseId}`);
      alert("Enrolled Successfully ✅");
    } catch (err) {
      console.error(err);

      if (err.response?.status === 401) {
        alert("Session expired or unauthorized. Please login again.");
        navigate("/login");
      } else {
        alert("Enrollment failed ❌");
      }
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");

    alert("Logged out ✅");
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ marginBottom: "20px" }}>
        <a href="/">Home</a> |{" "}
        <a href="/login">Login</a> |{" "}
        <a href="/register">Register</a> |{" "}
        <a href="/my-courses">My Courses</a> |{" "}
        <a href="/add-course">Add Course</a> |{" "}
        {userId && (
          <button onClick={logout} style={{ marginLeft: "10px" }}>
            Logout
          </button>
        )}
      </div>

      <h1>Course List</h1>

      {loading ? (
        <p>Loading courses...</p>
      ) : error ? (
        <p>{error}</p>
      ) : courses.length === 0 ? (
        <p>No courses available yet. Add your first course!</p>
      ) : (
        courses.map((course) => (
          <div
            key={course.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            <h3>{course.name}</h3>
            <p>{course.description}</p>

            <button onClick={() => enroll(course.id)}>
              Enroll
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
