
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function AddCourse() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const addCourse = async (e) => {
    e.preventDefault();

    if (!name.trim() || !description.trim()) {
      alert("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);

      await api.post("/api/courses", {
        name: name.trim(),
        description: description.trim(),
      });

      alert("Course added successfully!");
      navigate("/");

    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        alert("Session expired or unauthorized. Please login again.");
        navigate("/login");
      } else {
        alert("Unable to add course. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Course</h2>

      <form onSubmit={addCourse}>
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

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Course"}
        </button>
      </form>
    </div>
  );
}

export default AddCourse;
