import { useEffect, useState } from "react";
import api from "../api/api";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get("/api/courses")
      .then(res => setCourses(res.data))
      .catch(() => alert("Error loading courses"));
  }, []);

  const enroll = async (courseId) => {
    const user = JSON.parse(localStorage.getItem("user"));

    await api.post(`/api/enroll/${user.id}/${courseId}`);
    alert("Enrolled successfully ✅");
  };

  return (
    <div>
      <h2>Courses</h2>

      {courses.map(c => (
        <div key={c.id}>
          <h3>{c.name}</h3>
          <p>{c.description}</p>
          <button onClick={() => enroll(c.id)}>Enroll</button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Courses;
