
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api/api";
import { useAuth } from "./context/AuthContext";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user, role } = useAuth();
  const userId = user?.id;

  const navigate = useNavigate();

  // Fetch available courses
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

  // Enroll in a course
  const enroll = async (courseId) => {
    if (!userId) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    try {
      await api.post(`/api/enrollments/${courseId}`);
      alert("Enrolled Successfully!");
    } catch (err) {
      console.error(err);

      if (err.response?.status === 401) {
        alert("Session expired. Please login again.");
        navigate("/login");
      } else {
        alert("Enrollment failed!");
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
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
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{course.name}</h3>
            <p>{course.description}</p>

            {/* Only students can enroll */}
            {role === "ROLE_STUDENT" && (
              <button onClick={() => enroll(course.id)}>
                Enroll
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default App;
