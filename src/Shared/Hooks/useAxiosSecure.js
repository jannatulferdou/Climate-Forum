import axios from 'axios';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router';
import { AuthContext } from '../JoinWebsite/Provider/AuthProvider';

const axiosSecure = axios.create({
    baseURL: `https://climate-3swo.onrender.com/`,
});

const useAxiosSecure = () => {
    const { user, logOut } = useContext(AuthContext);
    const navigate = useNavigate();

    // Only set the Authorization header if user and accessToken are available
    axiosSecure.interceptors.request.use(
        (config) => {
            if (user && user.accessToken) {
                config.headers.Authorization = `Bearer ${user.accessToken}`;
            }
            return config;
        },
        (error) => {
            return Promise.reject(error);
        }
    );

    axiosSecure.interceptors.response.use(
        (res) => {
            return res;
        },
        (error) => {
            const status = error.response?.status; // Ensure it's error.response.status
            if (status === 403) {
                navigate('/forbidden');
            } else if (status === 401) {
                logOut()
                    .then(() => {
                        navigate('/auth/login');
                    })
                    .catch(() => {});
            }

            return Promise.reject(error);
        }
    );

    return axiosSecure;
};

export default useAxiosSecure;
