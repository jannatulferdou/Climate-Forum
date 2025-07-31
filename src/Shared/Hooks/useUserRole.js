import { useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AuthContext } from '../JoinWebsite/Provider/AuthProvider';
import useAxiosSecure from './useAxiosSecure'; // Import the secure instance

const useUserRole = () => {
  const { user, loading: authLoading } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure(); // Get the secure instance

  const { 
    data: userData, 
    isLoading: roleLoading, 
    error: roleError,
    refetch 
  } = useQuery({
    queryKey: ['userRole', user?.uid],
    enabled: !!user?.uid,
    queryFn: async () => {
      try {
        const res = await axiosSecure.get(`/users/${user.uid}`);
        return res.data;
      } catch (error) {
        console.error("Error fetching user role:", error);
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 2
  });

  return { 
    role: userData?.role || 'user',
    roleLoading: authLoading || roleLoading,
    roleError,
    refetch,
    isAdmin: userData?.role === 'admin',
    isMember: userData?.isMember || userData?.role === 'admin',
    userData
  };
};

export default useUserRole;