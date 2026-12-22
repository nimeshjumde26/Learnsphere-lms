
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function MyCourses() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const navigate = useNavigate();

  // Load enrollments
  useEffect(() => {
    if (!userId) {
      alert("Please login first ❗");
      navigate("/login");
      return;
    }

    const loadEnrollments = async () => {
      try {
        const res = await api.get("/api/enrollments/me");

        setEnrollments(res.data);
      } catch (err) {
        console.error(err);

        if (err.response?.status === 401) {
          alert("Session expired or unauthorized. Please login again.");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    loadEnrollments();
  }, [userId, navigate]);

  // Remove duplicate courses
  const uniqueCourses = [
    ...new Map(
      enrollments.map((e) => [e.course.id, e])
    ).values(),
  ];

  // Mark course as completed
  const markComplete = async (enrollmentId) => {
    try {
      await api.post(
        `/api/enrollments/complete/${enrollmentId}`
      );

      alert("Course completed ✅");

      setEnrollments((prev) =>
        prev.map((e) =>
          e.id === enrollmentId
            ? { ...e, completed: true }
            : e
        )
      );
    } catch (err) {
      console.error(err);

      if (err.response?.status === 401) {
        alert("Session expired or unauthorized. Please login again.");
        navigate("/login");
      } else if (err.response?.status === 403) {
        alert("You are not authorized to modify this enrollment.");
      } else {
        alert("Unable to mark course as completed.");
      }
    }
  };

  if (loading) {
    return <p>Loading your courses...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Courses</h2>

      <h3>Total Courses: {uniqueCourses.length}</h3>

      {uniqueCourses.length === 0 ? (
        <p>No courses enrolled</p>
      ) : (
        uniqueCourses.map((e) => (
          <div
            key={e.course.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
              borderRadius: "6px",
            }}
          >
            <h3>{e.course.name}</h3>
            <p>{e.course.description}</p>

            <p>
              <strong>Status:</strong>{" "}
              {e.completed ? "Completed ✅" : "Pending ⏳"}
            </p>

            {!e.completed && (
              <button onClick={() => markComplete(e.id)}>
                Mark Complete
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MyCourses;
