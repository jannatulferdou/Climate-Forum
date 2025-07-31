import { useQuery } from '@tanstack/react-query';
import { useContext } from 'react';
import { AuthContext } from '../JoinWebsite/Provider/AuthProvider';
import useAxiosSecure from './useAxiosSecure';


const useUserRole = () => {
    const { user, loading: authLoading } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();

    const { 
        data: role = 'user', 
        isLoading: roleLoading, 
        refetch 
    } = useQuery({
        queryKey: ['userRole', user?.email],
        enabled: !authLoading && !!user?.email,
        queryFn: async () => {
            try {
                const res = await axiosSecure.get(`/users/${user.email}/role`);
                return res.data.role || 'user';
            } catch (error) {
                console.error("Error fetching user role:", error);
                return 'user'; 
            }
        },
       
        staleTime: 5 * 60 * 1000,
    });

    return { 
        role, 
        roleLoading: authLoading || roleLoading, 
        refetch,
        isAdmin: role === 'admin',
        isMember: role === 'member' || role === 'admin' 
    };
};

export default useUserRole;