import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // Not logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Wrong role
  if (role && currentUser?.role !== role) {
    return <Navigate to="/" replace />;
  }

  // Authorized
  return children;
}

export default ProtectedRoute;