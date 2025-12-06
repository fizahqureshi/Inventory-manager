import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useSelector((s) => s.auth);
  if (loading) return <div style={{ padding: 40 }}>Checking session...</div>;
  return user ? children : <Navigate to="/login" replace />;
}
