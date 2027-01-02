
import React from "react";
import ReactDOM from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import "./index.css";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import MyCourses from "./pages/Mycourses";
import AddCourse from "./pages/AddCourse";
import Dashboard from "./pages/DashBoard";
import InstructorDashboard from "./pages/InstructorDashboard";
import InstructorCourses from "./pages/InstructorCourses";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminCourses from "./pages/AdminCourses";
import AdminInstructorApplications from "./pages/AdminInstructorApplications";

// Authentication and layout
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

// Role-based dashboard redirect
function RoleBasedRedirect() {
  const { role } = useAuth();

  const dashboardPaths = {
    ROLE_STUDENT: "/student/dashboard",
    ROLE_INSTRUCTOR: "/instructor/dashboard",
    ROLE_ADMIN: "/admin/dashboard"
  };

  return (
    <Navigate
      to={dashboardPaths[role] || "/login"}
      replace
    />
  );
}

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public authentication pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Shared layout: Navbar + page content */}
          <Route element={<AppLayout />}>

            {/* Public course browsing */}
            <Route
              path="/courses"
              element={<Courses />}
            />

            {/* Protected application routes */}
            <Route element={<ProtectedRoute />}>

              {/* Default dashboard redirect */}
              <Route
                path="/"
                element={<RoleBasedRedirect />}
              />

              {/* Student routes */}
              <Route
                path="/student/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["ROLE_STUDENT"]}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/my-courses"
                element={
                  <ProtectedRoute allowedRoles={["ROLE_STUDENT"]}>
                    <MyCourses />
                  </ProtectedRoute>
                }
              />

              {/* Instructor routes */}
              <Route
                path="/instructor/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["ROLE_INSTRUCTOR"]}>
                    <InstructorDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/instructor/courses"
                element={
                  <ProtectedRoute allowedRoles={["ROLE_INSTRUCTOR"]}>
                    <InstructorCourses />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/add-course"
                element={
                  <ProtectedRoute
                    allowedRoles={[
                      "ROLE_INSTRUCTOR",
                      "ROLE_ADMIN"
                    ]}
                  >
                    <AddCourse />
                  </ProtectedRoute>
                }
              />

              {/* Admin routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/courses"
                element={
                  <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                    <AdminCourses />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/instructor-applications"
                element={
                  <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                    <AdminInstructorApplications />
                  </ProtectedRoute>
                }
              />

            </Route>

          </Route>

          {/* Unknown routes */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
