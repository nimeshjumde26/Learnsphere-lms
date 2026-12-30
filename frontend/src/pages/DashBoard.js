
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get("/api/enrollments/me");
        setEnrollments(response.data);
      } catch (err) {
        console.error("Dashboard API error:", err);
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
    ).values()
  ];

  const totalCourses = uniqueCourses.length;

  const completedCourses = uniqueCourses.filter(
    (e) => e.completed
  ).length;

  const inProgressCourses = totalCourses - completedCourses;

  const completionPercentage =
    totalCourses === 0
      ? 0
      : Math.round((completedCourses / totalCourses) * 100);

  if (loading) {
    return (
      <div style={pageStyle}>
        <p>Loading your learning dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={pageStyle}>
        <p style={{ color: "#dc2626" }}>{error}</p>
        <button
          style={primaryButtonStyle}
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  const statistics = [
    {
      title: "Total Courses",
      value: totalCourses,
      icon: "📚",
      color: "#2563eb"
    },
    {
      title: "Completed",
      value: completedCourses,
      icon: "🏆",
      color: "#059669"
    },
    {
      title: "In Progress",
      value: inProgressCourses,
      icon: "⏳",
      color: "#d97706"
    },
    {
      title: "Overall Progress",
      value: `${completionPercentage}%`,
      icon: "📈",
      color: "#7c3aed"
    }
  ];

  return (
    <div style={pageStyle}>

      {/* Welcome Section */}
      <section style={welcomeStyle}>
        <div>
          <p style={welcomeLabelStyle}>STUDENT DASHBOARD</p>

          <h1 style={welcomeHeadingStyle}>
            Welcome back, {user?.username}! 👋
          </h1>

          <p style={welcomeTextStyle}>
            Every course you complete brings you one step
            closer to your goals. Keep learning with LearnSphere!
          </p>

          <button
            onClick={() => navigate("/courses")}
            style={primaryButtonStyle}
          >
            Explore Courses →
          </button>
        </div>

        <div style={welcomeIconStyle}>🎓</div>
      </section>

      {/* Quick Actions */}
      <section style={sectionStyle}>
        <h2>Quick Actions</h2>

        <div style={quickActionsGridStyle}>
          <div
            style={actionCardStyle}
            onClick={() => navigate("/courses")}
          >
            <span style={actionIconStyle}>🔍</span>
            <h3>Browse Courses</h3>
            <p>Discover courses and start learning.</p>
          </div>

          <div
            style={actionCardStyle}
            onClick={() => navigate("/my-courses")}
          >
            <span style={actionIconStyle}>📖</span>
            <h3>My Learning</h3>
            <p>Track your enrolled courses and progress.</p>
          </div>
        </div>
      </section>

      {/* Learning Statistics */}
      <section style={sectionStyle}>
        <h2>Your Learning Overview</h2>

        <div style={statsGridStyle}>
          {statistics.map((stat) => (
            <div key={stat.title} style={statCardStyle}>
              <div style={statHeaderStyle}>
                <h3>{stat.title}</h3>
                <span style={{ fontSize: "25px" }}>
                  {stat.icon}
                </span>
              </div>

              <h1 style={{ color: stat.color, marginBottom: 0 }}>
                {stat.value}
              </h1>
            </div>
          ))}
        </div>
      </section>

      {/* Overall Progress */}
      <section style={progressCardStyle}>
        <div style={progressHeaderStyle}>
          <div>
            <h2 style={{ marginTop: 0 }}>
              Your Learning Progress
            </h2>
            <p>Keep going! Every completed course counts.</p>
          </div>

          <h2 style={{ color: "#2563eb" }}>
            {completionPercentage}%
          </h2>
        </div>

        <div style={progressTrackStyle}>
          <div
            style={{
              ...progressFillStyle,
              width: `${completionPercentage}%`
            }}
          />
        </div>

        <p style={{ marginBottom: 0 }}>
          {completedCourses} of {totalCourses} courses completed
        </p>

        {totalCourses === 0 && (
          <p>
            You haven't enrolled in any courses yet.
            Explore courses to begin your learning journey!
          </p>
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

const welcomeLabelStyle = {
  color: "#2563eb",
  fontWeight: "bold",
  letterSpacing: "2px"
};

const welcomeHeadingStyle = {
  fontSize: "clamp(26px, 4vw, 38px)",
  margin: "15px 0"
};

const welcomeTextStyle = {
  color: "#475569",
  fontSize: "17px",
  maxWidth: "650px",
  lineHeight: "1.6"
};

const welcomeIconStyle = {
  fontSize: "75px",
  padding: "15px"
};

const sectionStyle = {
  marginTop: "35px"
};

const primaryButtonStyle = {
  padding: "12px 22px",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: "bold"
};

const quickActionsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "20px",
  marginTop: "20px"
};

const actionCardStyle = {
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  padding: "22px",
  cursor: "pointer",
  backgroundColor: "#fff"
};

const actionIconStyle = {
  fontSize: "30px"
};

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
  gap: "20px",
  marginTop: "20px"
};

const statCardStyle = {
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  padding: "22px",
  backgroundColor: "#fff"
};

const statHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px"
};

const progressCardStyle = {
  marginTop: "35px",
  padding: "25px",
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  backgroundColor: "#fff"
};

const progressHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "10px"
};

const progressTrackStyle = {
  height: "13px",
  backgroundColor: "#e5e7eb",
  borderRadius: "10px",
  overflow: "hidden",
  marginTop: "20px"
};

const progressFillStyle = {
  height: "100%",
  backgroundColor: "#0f766e",
  borderRadius: "10px",
  transition: "width 0.5s ease"
};

export default Dashboard;
