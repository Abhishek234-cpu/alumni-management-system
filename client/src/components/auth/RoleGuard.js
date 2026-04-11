import React from "react";
import { Navigate } from "react-router-dom";

const RoleGuard = ({ allowedRoles, children }) => {

  const role = localStorage.getItem("role");

  // If user not logged in
  if (!role) {
    return <Navigate to="/" replace />;
  }

  // If role not allowed
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // If allowed
  return children;
};

export default RoleGuard;