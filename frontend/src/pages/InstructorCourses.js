
import { useEffect, useState } from "react";
import api from "../api/api";

function InstructorCourses() {
  const [courses, setCourses] = useState([]);
  const [studentsByCourse, setStudentsByCourse] = useState({});
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  const [editingCourseId, setEditingCourseId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchInstructorCourses();
  }, []);

  const fetchInstructorCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/instructor/courses");
      const instructorCourses = response.data;

      setCourses(instructorCourses);

      const studentResponses = await Promise.all(
        instructorCourses.map((course) =>
          api.get(`/api/instructor/courses/${course.id}/students`)
        )
      );

      const students = {};

      instructorCourses.forEach((course, index) => {
        students[course.id] = studentResponses[index].data;
      });

      setStudentsByCourse(students);
    } catch (error) {
      console.error("Failed to fetch instructor courses:", error);
      setError("Unable to load your teaching courses.");
    } finally {
      setLoading(false);
    }
  };

  const toggleStudents = (courseId) => {
    setSelectedCourseId((currentId) =>
      currentId === courseId ? null : courseId
    );
  };

  // Start editing a course
  const handleEdit = (course) => {
    setEditingCourseId(course.id);
    setEditName(course.name);
    setEditDescription(course.description || "");
    setError("");
    setMessage("");
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingCourseId(null);
    setEditName("");
    setEditDescription("");
  };

  // Save updated course
  const handleUpdate = async (courseId) => {
    if (!editName.trim() || !editDescription.trim()) {
      setError("Course name and description are required.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await api.put(`/api/instructor/courses/${courseId}`, {
        name: editName.trim(),
        description: editDescription.trim()
      });

      setMessage("Course updated successfully.");
      cancelEdit();

      await fetchInstructorCourses();
    } catch (error) {
      console.error("Failed to update course:", error);

      setError(
        error.response?.data?.message ||
        "Unable to update course. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete course
  const handleDelete = async (courseId, courseName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${courseName}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setMessage("");

      await api.delete(`/api/instructor/courses/${courseId}`);

      setMessage("Course deleted successfully.");

      if (selectedCourseId === courseId) {
        setSelectedCourseId(null);
      }

      if (editingCourseId === courseId) {
        cancelEdit();
      }

      await fetchInstructorCourses();
    } catch (error) {
      console.error("Failed to delete course:", error);

      if (error.response?.status === 409) {
        setError(
          "This course cannot be deleted because students are enrolled in it."
        );
      } else {
        setError(
          error.response?.data?.message ||
          "Unable to delete course. Please try again."
        );
      }
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>My Teaching Courses</h1>

      <p>Manage your courses and monitor enrolled students.</p>

      {message && (
        <p style={{ color: "green" }}>{message}</p>
      )}

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      {loading ? (
        <p>Loading your courses...</p>
      ) : courses.length === 0 ? (
        <div>
          <p>You haven't created any courses yet.</p>
        </div>
      ) : (
        <div style={gridStyle}>
          {courses.map((course) => {
            const students = studentsByCourse[course.id] || [];
            const isEditing = editingCourseId === course.id;

            return (
              <div key={course.id} style={courseCardStyle}>
                {isEditing ? (
                  <>
                    <h2>Edit Course</h2>

                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Course Name"
                      style={inputStyle}
                    />

                    <textarea
                      value={editDescription}
                      onChange={(e) =>
                        setEditDescription(e.target.value)
                      }
                      placeholder="Course Description"
                      rows="4"
                      style={textareaStyle}
                    />

                    <button
                      onClick={() => handleUpdate(course.id)}
                      disabled={saving}
                      style={buttonStyle}
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      onClick={cancelEdit}
                      disabled={saving}
                      style={cancelButtonStyle}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <h2>{course.name}</h2>

                    <p>{course.description}</p>

                    <p>
                      <strong>Enrolled Students:</strong>{" "}
                      {students.length}
                    </p>

                    <div style={actionsStyle}>
                      <button
                        onClick={() => toggleStudents(course.id)}
                        style={buttonStyle}
                      >
                        {selectedCourseId === course.id
                          ? "Hide Students"
                          : "View Students"}
                      </button>

                      <button
                        onClick={() => handleEdit(course)}
                        style={editButtonStyle}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(course.id, course.name)
                        }
                        style={deleteButtonStyle}
                      >
                        Delete
                      </button>
                    </div>

                    {selectedCourseId === course.id && (
                      <div style={{ marginTop: "20px" }}>
                        <h3>Enrolled Students</h3>

                        {students.length === 0 ? (
                          <p>No students enrolled yet.</p>
                        ) : (
                          <div style={{ overflowX: "auto" }}>
                            <table style={tableStyle}>
                              <thead>
                                <tr>
                                  <th style={cellStyle}>Student ID</th>
                                  <th style={cellStyle}>Username</th>
                                  <th style={cellStyle}>Status</th>
                                </tr>
                              </thead>

                              <tbody>
                                {students.map((student) => (
                                  <tr key={student.enrollmentId}>
                                    <td style={cellStyle}>
                                      {student.studentId}
                                    </td>

                                    <td style={cellStyle}>
                                      {student.username}
                                    </td>

                                    <td style={cellStyle}>
                                      {student.completed
                                        ? "Completed"
                                        : "In Progress"}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
  marginTop: "25px"
};

const courseCardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "20px"
};

const actionsStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
  marginTop: "15px"
};

const buttonStyle = {
  padding: "10px 18px",
  backgroundColor: "#0f766e",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

const editButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#2563eb"
};

const deleteButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#dc2626"
};

const cancelButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#64748b",
  marginLeft: "10px"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  boxSizing: "border-box"
};

const textareaStyle = {
  ...inputStyle,
  resize: "vertical"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "10px"
};

const cellStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left"
};

export default InstructorCourses;
