
import { useContext } from "react";
import { AuthContext } from "../Shared/JoinWebsite/Provider/AuthProvider";
import { Navigate, useLocation } from "react-router-dom";

import axiosInstance from "../Shared/Hooks/axios";

import Loading from "../../Shared/Loading/Loading";
import { useQuery } from "@tanstack/react-query";

const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  // Wait for auth to load
  if (loading) return <Spinner />;

  const { data: isAdmin, isLoading: adminLoading } = useQuery({
    queryKey: ["isAdmin", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosInstance.get(`/users/admin/${user.email}`);
      return res.data?.isAdmin;
    },
  });

  if (adminLoading) return <Loading />;

  if (user && isAdmin) {
    return children;
  }

  return <Navigate to="/unauthorized" state={{ from: location }} replace />;
};

export default AdminRoute;
