import { Navigate, useLocation } from "react-router-dom";
import useUserRole from "../../Shared/Hooks/useUserRole";
import Loading from "../../Shared/Loading/Loading";


const AdminRoute = ({ children }) => {
  const { role, roleLoading } = useUserRole();
  const location = useLocation();

  if (roleLoading) return <Loading />;
  
  if (role === 'admin') {
    return children;
  }

  return <Navigate to="/dashboard/forbidden" state={{ from: location }} replace />;
};

export default AdminRoute;