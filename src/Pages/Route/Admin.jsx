import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../Shared/JoinWebsite/Provider/AuthProvider";
import axiosInstance from "../../Shared/Hooks/axios";
import Loading from "../../Shared/Loading/Loading";
import ErrorPage from "../../Shared/ErrorPage/ErrorPage";

const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

 
  if (loading) return <Loading />;

  
  if (!user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  
  const { 
    data: currentUser, 
    isLoading: isUserLoading, 
    error 
  } = useQuery({
    queryKey: ["adminCheck", user.uid],
    queryFn: async () => {
      try {
        // Using the same endpoint structure as your backend
        const res = await axiosInstance.get(`/users/${user.uid}`, {
          headers: {
            Authorization: `Bearer ${await user.getIdToken()}`
          }
        });
        return res.data;
      } catch (err) {
        throw new Error(err.response?.data?.message || "Failed to verify admin status");
      }
    },
    retry: 1,
    staleTime: 5 * 60 * 1000 
  });

  
  if (isUserLoading) return <Loading />;

  // Error handling
  if (error) {
    console.error("Admin verification error:", error);
    return <ErrorPage></ErrorPage>
  }

  
  if (currentUser?.role === "admin") {
    return children;
  }

  // User isn't admin - redirect to forbidden page
  return <Navigate to="/dashboard/forbidden" state={{ from: location }} replace />;
};

export default AdminRoute;