import { Navigate, Outlet } from "react-router";

const ADMIN_EMAIL = "admin@caisse-manager.test";

const AdminProtected = () => {
  const currentEmail = localStorage.getItem("token");

  if (currentEmail !== ADMIN_EMAIL) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AdminProtected;
