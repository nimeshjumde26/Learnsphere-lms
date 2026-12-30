import React, { useEffect, useState } from "react";
import api from "../api/api";

function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/courses");
      setCourses(response.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load courses. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div style={styles.loading}>
        Loading courses...
      </div>
    );
  }

  return (
    <div style={styles.container}>

      {/* Page Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.heading}>Manage Courses</h1>
          <p style={styles.subtitle}>
            Monitor and manage all courses available on LearnSphere.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Courses</div>
          <div style={styles.statValue}>{courses.length}</div>
          <div style={styles.statDescription}>
            Courses available on the platform
          </div>
        </div>
      </div>

      {/* Course Table */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>All Courses</h2>
            <p style={styles.sectionSubtitle}>
              Complete overview of registered courses and their instructors.
            </p>
          </div>

          <span style={styles.countBadge}>
            {courses.length} Courses
          </span>
        </div>

        {error ? (
          <div style={styles.error}>
            <p>{error}</p>
            <button onClick={fetchCourses} style={styles.retryButton}>
              Try Again
            </button>
          </div>
        ) : courses.length === 0 ? (
          <div style={styles.emptyState}>
            No courses have been added yet.
          </div>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Course ID</th>
                  <th style={styles.th}>Course Name</th>
                  <th style={styles.th}>Description</th>
                  <th style={styles.th}>Instructor ID</th>
                  <th style={styles.th}>Instructor Username</th>
                </tr>
              </thead>

              <tbody>
                {courses.map((course, index) => (
                  <tr
                    key={course.id}
                    style={{
                      backgroundColor:
                        index % 2 === 0 ? "#ffffff" : "#f8fafc"
                    }}
                  >
                    <td style={styles.td}>
                      <span style={styles.idBadge}>
                        #{course.id}
                      </span>
                    </td>

                    <td style={styles.td}>
                      <strong style={styles.courseName}>
                        {course.name}
                      </strong>
                    </td>

                    <td style={styles.descriptionCell}>
                      {course.description || "No description available"}
                    </td>

                    <td style={styles.td}>
                      {course.instructorId ?? "N/A"}
                    </td>

                    <td style={styles.td}>
                      {course.instructorUsername ? (
                        <span style={styles.instructorBadge}>
                          {course.instructorUsername}
                        </span>
                      ) : (
                        "N/A"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 45px",
    maxWidth: "1500px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b"
  },

  header: {
    marginBottom: "35px"
  },

  heading: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#172554",
    margin: "0 0 12px"
  },

  subtitle: {
    fontSize: "16px",
    color: "#64748b",
    margin: 0,
    lineHeight: "1.6"
  },

  statsContainer: {
    display: "flex",
    gap: "24px",
    marginBottom: "40px"
  },

  statCard: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "26px 30px",
    width: "280px",
    boxShadow: "0 3px 12px rgba(15, 23, 42, 0.04)"
  },

  statLabel: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#64748b",
    marginBottom: "16px"
  },

  statValue: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#2563eb",
    marginBottom: "8px"
  },

  statDescription: {
    fontSize: "13px",
    color: "#94a3b8"
  },

  section: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 3px 12px rgba(15, 23, 42, 0.04)"
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    marginBottom: "24px",
    flexWrap: "wrap"
  },

  sectionTitle: {
    fontSize: "21px",
    color: "#1e293b",
    margin: "0 0 8px"
  },

  sectionSubtitle: {
    fontSize: "14px",
    color: "#64748b",
    margin: 0
  },

  countBadge: {
    background: "#eff6ff",
    color: "#2563eb",
    padding: "9px 15px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600"
  },

  tableContainer: {
    width: "100%",
    overflowX: "auto",
    border: "1px solid #e2e8f0",
    borderRadius: "12px"
  },

  table: {
    width: "100%",
    minWidth: "850px",
    borderCollapse: "collapse",
    textAlign: "left"
  },

  th: {
    background: "#eff6ff",
    color: "#1e40af",
    padding: "18px 20px",
    fontSize: "14px",
    fontWeight: "700",
    borderBottom: "1px solid #dbeafe",
    whiteSpace: "nowrap"
  },

  td: {
    padding: "20px",
    fontSize: "14px",
    color: "#334155",
    borderBottom: "1px solid #e2e8f0",
    lineHeight: "1.6"
  },

  descriptionCell: {
    padding: "20px",
    fontSize: "14px",
    color: "#64748b",
    borderBottom: "1px solid #e2e8f0",
    lineHeight: "1.6",
    minWidth: "220px",
    maxWidth: "350px"
  },

  courseName: {
    color: "#1e293b",
    fontSize: "14px"
  },

  idBadge: {
    background: "#f1f5f9",
    color: "#475569",
    padding: "6px 10px",
    borderRadius: "7px",
    fontWeight: "600",
    fontSize: "13px"
  },

  instructorBadge: {
    background: "#ecfdf5",
    color: "#047857",
    padding: "7px 11px",
    borderRadius: "7px",
    fontSize: "13px",
    fontWeight: "600"
  },

  emptyState: {
    textAlign: "center",
    padding: "45px 20px",
    color: "#64748b",
    background: "#f8fafc",
    borderRadius: "10px"
  },

  error: {
    padding: "20px",
    color: "#b91c1c",
    background: "#fef2f2",
    borderRadius: "10px"
  },

  retryButton: {
    padding: "9px 16px",
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },

  loading: {
    padding: "50px",
    textAlign: "center",
    color: "#64748b",
    fontSize: "17px"
  }
};

export default AdminCourses;
