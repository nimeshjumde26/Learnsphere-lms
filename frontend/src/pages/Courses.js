import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

function Courses() {
  const { role } = useAuth();

  const [courses, setCourses] = useState([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isStudent = role === "ROLE_STUDENT";

  // Fetch courses and student's enrollments
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/api/courses");
        setCourses(response.data);

        if (isStudent) {
          const enrollmentResponse = await api.get(
            "/api/enrollments/me"
          );

          const ids = enrollmentResponse.data.map(
            (enrollment) => enrollment.course?.id
          );

          setEnrolledCourseIds(ids);
        }
      } catch (err) {
        console.error("Courses API error:", err);
        setError("Unable to load courses. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [isStudent]);

  // Enroll in a course
  const enroll = async (courseId) => {
    try {
      setEnrollingId(courseId);
      setMessage("");
      setError("");

      await api.post(`/api/enrollments/${courseId}`);

      setEnrolledCourseIds((prev) => [
        ...prev,
        courseId
      ]);

      setMessage("You have enrolled successfully! 🎉");
    } catch (err) {
      console.error("Enrollment error:", err);

      if (err.response?.status === 409) {
        setMessage("You are already enrolled in this course.");
        setEnrolledCourseIds((prev) =>
          prev.includes(courseId) ? prev : [...prev, courseId]
        );
      } else if (err.response?.status === 403) {
        setError("You are not authorized to enroll in this course.");
      } else {
        setError("Unable to enroll. Please try again.");
      }
    } finally {
      setEnrollingId(null);
    }
  };

  // Search courses
  const filteredCourses = courses.filter((course) =>
    `${course.name} ${course.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <div style={pageStyle}>Loading courses...</div>;
  }

  return (
    <div style={pageStyle}>

      <h1>Explore Courses 📚</h1>

      <p style={{ color: "#64748b" }}>
        Discover courses, develop new skills and continue
        your learning journey with LearnSphere.
      </p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search courses by name or description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchStyle}
      />

      {/* Messages */}
      {message && (
        <p style={{ color: "#059669", fontWeight: "bold" }}>
          {message}
        </p>
      )}

      {error && (
        <p style={{ color: "#dc2626" }}>
          {error}
        </p>
      )}

      {/* Course Count */}
      <h2>
        Available Courses ({filteredCourses.length})
      </h2>

      {/* Course Cards */}
      {filteredCourses.length === 0 ? (
        <p>No courses found.</p>
      ) : (
        <div style={coursesGridStyle}>
          {filteredCourses.map((course) => {
            const isEnrolled = enrolledCourseIds.includes(course.id);

            return (
              <div key={course.id} style={courseCardStyle}>

                <h2>{course.name}</h2>

                <p style={{ color: "#475569", lineHeight: "1.6" }}>
                  {course.description}
                </p>

                {course.instructor?.username && (
                  <p style={{ color: "#64748b" }}>
                    Instructor: {course.instructor.username}
                  </p>
                )}

                {isStudent && (
                  <button
                    onClick={() => enroll(course.id)}
                    disabled={isEnrolled || enrollingId === course.id}
                    style={{
                      ...enrollButtonStyle,
                      backgroundColor: isEnrolled
                        ? "#059669"
                        : "#2563eb",
                      cursor: isEnrolled ? "default" : "pointer",
                      opacity: enrollingId === course.id ? 0.7 : 1
                    }}
                  >
                    {enrollingId === course.id
                      ? "Enrolling..."
                      : isEnrolled
                      ? "Enrolled ✓"
                      : "Enroll Now"}
                  </button>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

const pageStyle = {
  padding: "30px",
  maxWidth: "1500px",
  margin: "0 auto"
};

const searchStyle = {
  width: "100%",
  maxWidth: "500px",
  padding: "13px",
  margin: "20px 0",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  fontSize: "15px",
  boxSizing: "border-box"
};

const coursesGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
  marginTop: "20px"
};

const courseCardStyle = {
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  padding: "22px",
  backgroundColor: "#fff"
};

const enrollButtonStyle = {
  padding: "11px 20px",
  color: "#fff",
  border: "none",
  borderRadius: "7px",
  fontSize: "14px",
  fontWeight: "bold",
  marginTop: "12px"
};

export default Courses;