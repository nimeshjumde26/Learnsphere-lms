
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function InstructorDashboard() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalCourses: 0,
    totalStudents: 0,
    completedEnrollments: 0,
    inProgressEnrollments: 0
  });

  const [coursePerformance, setCoursePerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch instructor-owned courses
      const response = await api.get("/api/instructor/courses");
      const instructorCourses = response.data;

      setCourses(instructorCourses);

      // Fetch enrolled students for each course
      const studentResponses = await Promise.all(
        instructorCourses.map((course) =>
          api.get(
            `/api/instructor/courses/${course.id}/students`
          )
        )
      );

      let completed = 0;
      let inProgress = 0;

      const uniqueStudentIds = new Set();

      // Calculate course-wise performance
      const performance = instructorCourses.map(
        (course, index) => {
          const students = studentResponses[index].data;

          students.forEach((student) => {
            uniqueStudentIds.add(student.studentId);

            if (student.completed) {
              completed++;
            } else {
              inProgress++;
            }
          });

          const total = students.length;
          const completedCount = students.filter(
            (student) => student.completed
          ).length;

          const percentage =
            total === 0
              ? 0
              : Math.round((completedCount / total) * 100);

          return {
            id: course.id,
            name: course.name,
            totalStudents: total,
            completed: completedCount,
            inProgress: total - completedCount,
            completionPercentage: percentage
          };
        }
      );

      setAnalytics({
        totalCourses: instructorCourses.length,
        totalStudents: uniqueStudentIds.size,
        completedEnrollments: completed,
        inProgressEnrollments: inProgress
      });

      setCoursePerformance(performance);

    } catch (error) {
      console.error(
        "Failed to fetch instructor dashboard:",
        error
      );

      setError(
        "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const statistics = [
    {
      title: "Total Courses",
      value: analytics.totalCourses,
      icon: "📚",
      color: "#2563eb"
    },
    {
      title: "Total Students",
      value: analytics.totalStudents,
      icon: "👨‍🎓",
      color: "#7c3aed"
    },
    {
      title: "Completed Enrollments",
      value: analytics.completedEnrollments,
      icon: "🏆",
      color: "#059669"
    },
    {
      title: "In Progress",
      value: analytics.inProgressEnrollments,
      icon: "⏳",
      color: "#d97706"
    }
  ];

  if (loading) {
    return (
      <div style={pageStyle}>
        <p>Loading instructor dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={pageStyle}>
        <p style={{ color: "#dc2626" }}>{error}</p>

        <button
          onClick={fetchDashboardData}
          style={primaryButtonStyle}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={pageStyle}>

      {/* Welcome Section */}
      <section style={welcomeStyle}>
        <div>
          <p style={welcomeLabelStyle}>
            INSTRUCTOR DASHBOARD
          </p>

          <h1 style={welcomeHeadingStyle}>
            Welcome Back, Instructor! 👋
          </h1>

          <p style={welcomeTextStyle}>
            Manage your courses, track student progress
            and help learners achieve their goals.
          </p>

          <button
            onClick={() => navigate("/add-course")}
            style={primaryButtonStyle}
          >
            + Create New Course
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
            onClick={() => navigate("/instructor/courses")}
          >
            <span style={actionIconStyle}>📚</span>
            <h3>My Teaching Courses</h3>
            <p>View, edit and manage your courses.</p>
          </div>

          <div
            style={actionCardStyle}
            onClick={() => navigate("/add-course")}
          >
            <span style={actionIconStyle}>➕</span>
            <h3>Create Course</h3>
            <p>Share your knowledge with new learners.</p>
          </div>
        </div>
      </section>

      {/* Analytics */}
      <section style={sectionStyle}>
        <h2>Teaching Overview</h2>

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

      {/* Course Performance */}
      <section style={sectionStyle}>
        <h2>Course Performance</h2>

        {coursePerformance.length === 0 ? (
          <div style={emptyStyle}>
            <h3>No courses created yet.</h3>
            <p>Create your first course to see its performance.</p>
          </div>
        ) : (
          <div style={performanceGridStyle}>
            {coursePerformance.map((course) => (
              <div
                key={course.id}
                style={performanceCardStyle}
              >
                <h3>{course.name}</h3>

                <div style={performanceStatsStyle}>
                  <p>
                    <strong>Enrolled Students:</strong>{" "}
                    {course.totalStudents}
                  </p>

                  <p>
                    <strong>Completed:</strong>{" "}
                    {course.completed}
                  </p>

                  <p>
                    <strong>In Progress:</strong>{" "}
                    {course.inProgress}
                  </p>
                </div>

                <div style={progressHeaderStyle}>
                  <strong>Completion Rate</strong>
                  <strong>
                    {course.completionPercentage}%
                  </strong>
                </div>

                <div style={progressTrackStyle}>
                  <div
                    style={{
                      ...progressFillStyle,
                      width: `${course.completionPercentage}%`
                    }}
                  />
                </div>

                <button
                  onClick={() =>
                    navigate("/instructor/courses")
                  }
                  style={secondaryButtonStyle}
                >
                  Manage Course
                </button>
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
  padding: "25px 30px",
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
  fontSize: "clamp(25px, 3vw, 34px)",
  margin: "10px 0"
};

const welcomeTextStyle = {
  color: "#475569",
  fontSize: "16px",
  maxWidth: "650px",
  lineHeight: "1.5"
};

const welcomeIconStyle = {
  fontSize: "65px",
  padding: "10px"
};

const sectionStyle = {
  marginTop: "30px"
};

const primaryButtonStyle = {
  padding: "11px 20px",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer",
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
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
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

const performanceGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
  marginTop: "20px"
};

const performanceCardStyle = {
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  padding: "22px",
  backgroundColor: "#fff"
};

const performanceStatsStyle = {
  color: "#475569",
  lineHeight: "1.5"
};

const progressHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "20px",
  gap: "10px"
};

const progressTrackStyle = {
  height: "12px",
  backgroundColor: "#e5e7eb",
  borderRadius: "10px",
  overflow: "hidden",
  marginTop: "10px"
};

const progressFillStyle = {
  height: "100%",
  backgroundColor: "#0f766e",
  borderRadius: "10px",
  transition: "width 0.5s ease"
};

const secondaryButtonStyle = {
  ...primaryButtonStyle,
  marginTop: "18px",
  backgroundColor: "#0f766e"
};

const emptyStyle = {
  padding: "25px",
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  marginTop: "20px"
};

export default InstructorDashboard;
