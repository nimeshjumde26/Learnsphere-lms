import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

function MyCourses() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadEnrollments = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/api/enrollments/me");
        setEnrollments(response.data);
      } catch (err) {
        console.error("Failed to load enrollments:", err);

        if (err.response?.status === 401) {
          navigate("/login");
        } else {
          setError("Unable to load your enrolled courses.");
        }
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      loadEnrollments();
    } else {
      navigate("/login");
    }
  }, [user, navigate]);

  // Remove duplicate courses
  const uniqueCourses = [
    ...new Map(
      enrollments.map((e) => [e.course.id, e])
    ).values(),
  ];

  const completedCourses = uniqueCourses.filter(
    (e) => e.completed
  ).length;

  const markComplete = async (enrollmentId) => {
    try {
      setUpdatingId(enrollmentId);
      setError("");
      setSuccess("");

      await api.post(
        `/api/enrollments/complete/${enrollmentId}`
      );

      setEnrollments((previous) =>
        previous.map((e) =>
          e.id === enrollmentId
            ? { ...e, completed: true }
            : e
        )
      );

      setSuccess("Course marked as completed successfully!");
    } catch (err) {
      console.error("Failed to complete course:", err);

      if (err.response?.status === 401) {
        navigate("/login");
      } else if (err.response?.status === 403) {
        setError("You are not authorized to update this enrollment.");
      } else {
        setError("Unable to mark the course as completed.");
      }
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <p style={{ padding: "30px" }}>Loading your courses...</p>;
  }

  return (
    <div style={pageStyle}>
      <h1>My Learning</h1>
      <p>Track your enrolled courses and learning progress.</p>

      {error && <p style={errorStyle}>{error}</p>}
      {success && <p style={successStyle}>{success}</p>}

      <div style={summaryStyle}>
        <div style={summaryCardStyle}>
          <h3>Total Courses</h3>
          <h1>{uniqueCourses.length}</h1>
        </div>

        <div style={summaryCardStyle}>
          <h3>Completed Courses</h3>
          <h1>{completedCourses}</h1>
        </div>

        <div style={summaryCardStyle}>
          <h3>In Progress</h3>
          <h1>{uniqueCourses.length - completedCourses}</h1>
        </div>
      </div>

      <h2 style={{ marginTop: "35px" }}>Enrolled Courses</h2>

      {uniqueCourses.length === 0 ? (
        <div style={emptyStyle}>
          <h3>You haven't enrolled in any courses yet.</h3>
          <button
            style={buttonStyle}
            onClick={() => navigate("/courses")}
          >
            Explore Courses
          </button>
        </div>
      ) : (
        uniqueCourses.map((enrollment) => {
          const completed = enrollment.completed;
          const progress = completed ? 100 : 0;

          return (
            <div key={enrollment.course.id} style={courseCardStyle}>
              <h2>{enrollment.course.name}</h2>

              <p>{enrollment.course.description}</p>

              <p>
                <strong>Status:</strong>{" "}
                {completed ? "Completed ✅" : "In Progress ⏳"}
              </p>

              <div style={progressBackgroundStyle}>
                <div
                  style={{
                    ...progressFillStyle,
                    width: `${progress}%`,
                  }}
                />
              </div>

              <p>{progress}% completed</p>

              {!completed && (
                <button
                  style={buttonStyle}
                  disabled={updatingId === enrollment.id}
                  onClick={() => markComplete(enrollment.id)}
                >
                  {updatingId === enrollment.id
                    ? "Updating..."
                    : "Mark Complete"}
                </button>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

const pageStyle = {
  padding: "30px",
};

const summaryStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginTop: "25px",
};

const summaryCardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "20px",
  backgroundColor: "#fff",
};

const courseCardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "25px",
  marginBottom: "20px",
  backgroundColor: "#fff",
};

const progressBackgroundStyle = {
  height: "10px",
  backgroundColor: "#e5e7eb",
  borderRadius: "10px",
  overflow: "hidden",
};

const progressFillStyle = {
  height: "100%",
  backgroundColor: "#0f766e",
  transition: "width 0.3s ease",
};

const buttonStyle = {
  padding: "10px 20px",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const emptyStyle = {
  padding: "25px",
  border: "1px solid #ddd",
  borderRadius: "10px",
};

const errorStyle = {
  color: "red",
};

const successStyle = {
  color: "green",
};

export default MyCourses;
