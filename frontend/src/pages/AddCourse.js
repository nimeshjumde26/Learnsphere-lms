import React, { useState } from "react";

function AddCourse() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const addCourse = () => {
    if (!name || !description) {
      alert("Please fill all fields ❗");
      return;
    }

    fetch("http://localhost:8080/api/courses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, description }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Course added ✅");
        window.location.href = "/";
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Course</h2>

      <input
        type="text"
        placeholder="Course Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />

      <button onClick={addCourse}>Add Course</button>
    </div>
  );
}

export default AddCourse;