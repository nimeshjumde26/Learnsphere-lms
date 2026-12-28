
import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

import App from "./App";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyCourses from "./pages/Mycourses";
import AddCourse from "./pages/AddCourse";
import Dashboard from "./pages/DashBoard";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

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

        {/* Routes accessible to authenticated users */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />

          <Route path="/courses" element={<App />} />

          <Route
            path="/my-courses"
            element={<MyCourses />}
          />

          {/* Only instructors and admins */}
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
