import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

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

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

// Redirect users according to their role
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
  <AuthProvider>
    <BrowserRouter>
      <Routes>

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Authenticated routes */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >

          <Route
            path="/"
            element={<RoleBasedRedirect />}
          />

          {/* Student Dashboard */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute allowedRoles={["ROLE_STUDENT"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Instructor Dashboard */}
          <Route
            path="/instructor/dashboard"
            element={
              <ProtectedRoute allowedRoles={["ROLE_INSTRUCTOR"]}>
                <InstructorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Instructor Teaching Courses */}
          <Route
            path="/instructor/courses"
            element={
              <ProtectedRoute allowedRoles={["ROLE_INSTRUCTOR"]}>
                <InstructorCourses />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Manage Users */}
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          {/* Admin Manage Courses */}
          <Route
            path="/admin/courses"
            element={
              <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                <AdminCourses />
              </ProtectedRoute>
            }
          />

          {/* Admin Instructor Applications */}
          <Route
            path="/admin/instructor-applications"
            element={
              <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
                <AdminInstructorApplications />
              </ProtectedRoute>
            }
          />

          {/* Browse Courses */}
          <Route
            path="/courses"
            element={<Courses />}
          />

          {/* Student Courses */}
          <Route
            path="/my-courses"
            element={
              <ProtectedRoute allowedRoles={["ROLE_STUDENT"]}>
                <MyCourses />
              </ProtectedRoute>
            }
          />

          {/* Instructor and Admin routes */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={[
                  "ROLE_INSTRUCTOR",
                  "ROLE_ADMIN"
                ]}
              >
                <Outlet />
              </ProtectedRoute>
            }
          >
            <Route
              path="/add-course"
              element={<AddCourse />}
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
);