import React, { useEffect, useState } from "react";
import api from "../api/api";

function AdminDashboard() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalCourses, setTotalCourses] = useState(0);
  const [pendingApplications, setPendingApplications] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAdminDashboard();
  }, []);

  const fetchAdminDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        usersResponse,
        coursesResponse,
        applicationsResponse
      ] = await Promise.all([
        api.get("/api/admin/users"),
        api.get("/api/admin/courses"),
        api.get("/api/admin/instructor-applications/pending")
      ]);

      setTotalUsers(usersResponse.data.length);
      setTotalCourses(coursesResponse.data.length);
      setPendingApplications(applicationsResponse.data.length);

    } catch (err) {
      console.error("Admin dashboard error:", err);
      setError("Unable to load admin dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  const statistics = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: "👥",
      color: "#2563eb"
    },
    {
      title: "Total Courses",
      value: totalCourses,
      icon: "📚",
      color: "#059669"
    },
    {
      title: "Pending Applications",
      value: pendingApplications,
      icon: "📋",
      color: "#d97706"
    }
  ];

  return (
    <div style={pageStyle}>
      {/* Welcome Section */}
      <section style={welcomeStyle}>
        <div>
          <p style={labelStyle}>ADMINISTRATION</p>

          <h1>Welcome, Admin! 👋</h1>

          <p>
            Manage LearnSphere users, courses and instructor
            applications from one place.
          </p>
        </div>

        <div style={{ fontSize: "65px" }}>🛡️</div>
      </section>

      {/* Platform Statistics */}
      <section style={{ marginTop: "35px" }}>
        <h2>Platform Overview</h2>

        {loading ? (
          <p>Loading admin dashboard...</p>
        ) : error ? (
          <div>
            <p style={{ color: "#dc2626" }}>{error}</p>

            <button onClick={fetchAdminDashboard}>
              Try Again
            </button>
          </div>
        ) : (
          <div style={statsGridStyle}>
            {statistics.map((stat) => (
              <div key={stat.title} style={cardStyle}>
                <div style={cardHeaderStyle}>
                  <h3>{stat.title}</h3>

                  <span style={{ fontSize: "28px" }}>
                    {stat.icon}
                  </span>
                </div>

                <h1 style={{ color: stat.color }}>
                  {stat.value}
                </h1>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const pageStyle = {
  padding: "30px",
  maxWidth: "1500px",
  margin: "0 auto"
};

const welcomeStyle = {
  padding: "35px",
  background: "linear-gradient(120deg, #eff6ff, #dbeafe)",
  borderRadius: "16px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  flexWrap: "wrap"
};

const labelStyle = {
  color: "#2563eb",
  fontWeight: "bold",
  letterSpacing: "2px"
};

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "25px",
  marginTop: "20px"
};

const cardStyle = {
  padding: "25px",
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  backgroundColor: "#fff"
};

const cardHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

export default AdminDashboard;
