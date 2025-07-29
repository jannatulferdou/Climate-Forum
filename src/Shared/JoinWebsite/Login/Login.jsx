import React, { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { AuthContext } from '../Provider/AuthProvider';
import EcoVoiceLogo from '../../EcoVoiceLogo/EcoVoiceLogo';

const Login = () => {
  const { createSignIn, resetPassword, googleSignIn } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm();

  const location = useLocation();
  const navigate = useNavigate();

  const onSubmit = async ({ email, password }) => {
    try {
      await createSignIn(email, password);
      
      Swal.fire({
        title: 'Login Successful!',
        text: 'Welcome back!',
        icon: 'success',
        confirmButtonText: 'Continue',
      }).then(() => {
        navigate(location.state?.from || '/');
      });
    } catch (error) {
      Swal.fire({
        title: 'Login Failed!',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Try Again',
      });
    }
  };

  const handleForgetPassword = () => {
    const email = getValues('email');
    setError('');
    if (!email) {
      setError('Please enter your email to reset password.');
      return;
    }

    resetPassword(email)
      .then(() => {
        Swal.fire('Success!', 'Password reset email sent.', 'success');
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await googleSignIn();
      
      Swal.fire({
        title: 'Google Login Successful!',
        text: `Welcome, ${result.user.displayName || 'User'}!`,
        icon: 'success',
        confirmButtonText: 'Continue',
      }).then(() => {
        navigate(location.state?.from || '/');
      });
    } catch (error) {
      Swal.fire({
        title: 'Google Login Failed!',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Try Again',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#d1fae5] via-[#ecfdf5] to-[#e0f2fe] px-4 py-12">
      <EcoVoiceLogo />
      
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white shadow-xl rounded-3xl p-8 border border-green-100"
      >
        <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
          Welcome Back to EcoForum 🌿
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
          <div className="relative">
            <input
              type="email"
              autoComplete="new-email"
              {...register('email', { required: 'Email is required' })}
              className={`peer w-full px-4 pt-5 pb-2 text-sm placeholder-transparent border rounded-md focus:outline-none focus:ring-2 transition-all ${
                errors.email ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-green-400'
              }`}
              placeholder="Email address"
            />
            <label className="absolute left-4 top-2 text-xs text-gray-500 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs transition-all">
              Email
            </label>
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Password Field */}
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              {...register('password', { required: 'Password is required' })}
              className={`peer w-full px-4 pt-5 pb-2 text-sm placeholder-transparent border rounded-md focus:outline-none focus:ring-2 transition-all ${
                errors.password ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-green-400'
              } pr-10`}
              placeholder="Password"
            />
            <label className="absolute left-4 top-2 text-xs text-gray-500 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs transition-all">
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500 hover:text-green-700"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          {/* Forgot Password Link */}
          <div className="text-right">
            <button
              type="button"
              onClick={handleForgetPassword}
              className="text-sm text-green-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition"
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Google Login Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-2 py-2 border border-gray-300 rounded-md hover:border-green-500 hover:text-green-700 transition"
        >
          <img src="https://img.icons8.com/color/16/000000/google-logo.png" alt="Google" />
          Sign in with Google
        </button>

        {/* Register Link */}
        <p className="text-center text-sm mt-6 text-gray-600">
          Don't have an account?{' '}
          <Link to="/auth/register" className="text-green-600 font-semibold hover:underline">
            Register Now
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;