import { Navigate, Outlet } from "react-router-dom";

/**
 * Protects routes that require authentication.
 * Checks localStorage for "accessToken"; if missing, redirects to /login.
 * Renders the child route (e.g. Dashboard) via <Outlet /> when authenticated.
 */
export default function ProtectedRoute() {
  const token = localStorage.getItem("accessToken");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
