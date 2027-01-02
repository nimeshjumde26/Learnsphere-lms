
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRoles }) {

  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  // Redirect unauthenticated users to login.
  // Preserve the page they originally wanted to visit.
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // Prevent users with unauthorized roles from accessing pages.
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  // Support both nested routes using Outlet
  // and routes using children.
  return children || <Outlet />;
}

export default ProtectedRoute;
