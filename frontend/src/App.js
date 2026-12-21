import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function App() {
  const [courses, setCourses] = useState([]);

  // ✅ Get user properly from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const navigate = useNavigate();

  // ✅ Fetch courses
  useEffect(() => {
    fetch("http://localhost:8080/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ Enroll function
  const enroll = (courseId) => {
    if (!userId) {
      alert("Please login first ❗");
      navigate("/login"); // ✅ no page reload
      return;
    }

    fetch(`http://localhost:8080/api/enrollments/${userId}/${courseId}`, {
      method: "POST",
    })
      .then((res) => res.json())
      .then(() => alert("Enrolled Successfully ✅"))
      .catch((err) => console.error(err));
  };

  // ✅ Logout function
  const logout = () => {
    localStorage.removeItem("user"); // ✅ correct key
    alert("Logged out ✅");
    navigate("/login"); // ✅ React navigation
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* ✅ Navigation Bar */}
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

      {/* ✅ Course Display */}
      {courses.length === 0 ? (
        <p>Loading...</p>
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