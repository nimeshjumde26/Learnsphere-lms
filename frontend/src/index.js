import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyCourses from "./pages/Mycourses";
import AddCourse from "./pages/AddCourse";

const root = ReactDOM.createRoot(document.getElementById("root"));

// ✅ Check login
const isLoggedIn = () => {
  return localStorage.getItem("user") !== null;
  
};

// auth token
// every header send
// back end understand for that user

// cors 

//local:3000 -- dev/8080 / allow

root.render(
  <BrowserRouter>
    <Routes>
      
      {/* ✅ Protected Home */}
      <Route
        path="/"
        element={
          isLoggedIn() ? <App /> : <Navigate to="/login" />
        }
      />

      {/* ✅ Protected pages */}
      <Route
        path="/my-courses"
        element={
          isLoggedIn() ? <MyCourses /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/add-course"
        element={
          isLoggedIn() ? <AddCourse /> : <Navigate to="/login" />
        }
      />

      {/* ✅ Public pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

    </Routes>
  </BrowserRouter>
);
