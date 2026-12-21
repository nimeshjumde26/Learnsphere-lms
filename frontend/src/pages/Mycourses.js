import React, { useEffect, useState } from "react";

function MyCourses() {
  const [enrollments, setEnrollments] = useState([]);

  // ✅ Get logged user
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  // ✅ Load enrollments
  useEffect(() => {
    if (!userId) {
      alert("Please login first ❗");
      window.location.href = "/login";
      return;
    }

    fetch(`http://localhost:8080/api/enrollments/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setEnrollments(data))
      .catch((err) => console.error(err));
  }, [userId]);

  // ✅ Remove duplicate courses
  const uniqueCourses = [
    ...new Map(enrollments.map((e) => [e.course.id, e])).values(),
  ];

  // ✅ Mark course as completed
  const markComplete = (enrollmentId) => {
    fetch(`http://localhost:8080/api/enrollments/complete/${enrollmentId}`, {
      method: "POST",
    })
      .then((res) => res.json())
      .then(() => {
        alert("Course completed ✅");

        // Update UI instantly
        setEnrollments((prev) =>
          prev.map((e) =>
            e.id === enrollmentId ? { ...e, completed: true } : e
          )
        );
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Courses</h2>

      {/* ✅ COUNT */}
      <h3>Total Courses: {uniqueCourses.length}</h3>

      {/* ✅ DISPLAY COURSES */}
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

            {/* ✅ Button only if not completed */}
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