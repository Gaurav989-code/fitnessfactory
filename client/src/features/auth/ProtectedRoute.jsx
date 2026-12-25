import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ allowedRoles }) => {
  const location = useLocation();

  const { user, token, isAuthenticated } = useSelector((state) => state.auth);

  // User is not logged in
  if (!isAuthenticated || !token || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Check user role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const redirectPath =
      user.role === "admin" ? "/admin/dashboard" : "/dashboard";

    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
