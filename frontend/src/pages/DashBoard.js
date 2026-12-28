
import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get("/api/enrollments/me");
        setEnrollments(response.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Remove duplicate courses
  const uniqueCourses = [
    ...new Map(
      enrollments.map((e) => [e.course.id, e])
    ).values(),
  ];

  const totalCourses = uniqueCourses.length;

  const completedCourses = uniqueCourses.filter(
    (e) => e.completed
  ).length;

  const inProgressCourses = totalCourses - completedCourses;

  const completionPercentage =
    totalCourses === 0
      ? 0
      : Math.round(
          (completedCourses / totalCourses) * 100
        );

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div style={{ padding: "25px" }}>

      <h1>Welcome back, {user?.username}! 👋</h1>

      <p>Continue your learning journey with LearnSphere.</p>

      {/* Statistics */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>

        <div style={cardStyle}>
          <h3>Total Courses</h3>
          <h1>{totalCourses}</h1>
        </div>

        <div style={cardStyle}>
          <h3>Completed</h3>
          <h1>{completedCourses}</h1>
        </div>

        <div style={cardStyle}>
          <h3>In Progress</h3>
          <h1>{inProgressCourses}</h1>
        </div>

        <div style={cardStyle}>
          <h3>Overall Progress</h3>
          <h1>{completionPercentage}%</h1>
        </div>

      </div>

      {/* Enrolled Courses */}
      <h2 style={{ marginTop: "40px" }}>
        My Learning
      </h2>

      {uniqueCourses.length === 0 ? (
        <p>You haven't enrolled in any courses yet.</p>
      ) : (
        uniqueCourses.map((e) => (
          <div key={e.course.id} style={cardStyle}>

            <h3>{e.course.name}</h3>

            <p>{e.course.description}</p>

            <p>
              Status:{" "}
              {e.completed ? "Completed ✅" : "In Progress ⏳"}
            </p>

            <div style={{
              background: "#e5e7eb",
              height: "10px",
              borderRadius: "10px",
              overflow: "hidden"
            }}>
              <div style={{
                width: e.completed ? "100%" : "0%",
                background: "#2563eb",
                height: "100%"
              }} />
            </div>

            <p>
              {e.completed ? "100%" : "0%"} completed
            </p>

          </div>
        ))
      )}

    </div>
  );
}

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "20px",
  marginBottom: "15px",
  backgroundColor: "#fff"
};

export default Dashboard;
