import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { AuthContext } from '../Provider/AuthProvider';
import EcoVoiceLogo from '../../EcoVoiceLogo/EcoVoiceLogo';

const Register = () => {
  const { createUser, googleSignIn } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Password validation flags
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const isLongEnough = password.length >= 6;

  const onSubmit = async ({ name, email, photoURL, password }) => {
    try {
      await createUser(email, password, name, photoURL);
      
      Swal.fire({
        title: 'Registration Successful!',
        text: 'You have registered successfully 🎉',
        icon: 'success',
        confirmButtonText: 'Go to Home'
      }).then(() => {
        navigate('/');
      });
    } catch (error) {
      Swal.fire({
        title: 'Registration Failed!',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Try Again'
      });
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await googleSignIn();
      
      Swal.fire({
        title: 'Google Login Successful!',
        text: `Welcome, ${result.user.displayName || 'User'}!`,
        icon: 'success',
        confirmButtonText: 'Continue'
      }).then(() => {
        navigate('/');
      });
    } catch (error) {
      Swal.fire({
        title: 'Google Login Failed!',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Try Again'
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
          Join EcoForum Today 🌱
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name Field */}
          <div className="relative">
            <input
              type="text"
              {...register('name', { 
                required: 'Name is required',
                minLength: {
                  value: 5,
                  message: 'Name should be at least 5 characters'
                }
              })}
              className={`peer w-full px-4 pt-5 pb-2 text-sm placeholder-transparent border rounded-md focus:outline-none focus:ring-2 transition-all ${
                errors.name ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-green-400'
              }`}
              placeholder="Full name"
            />
            <label className="absolute left-4 top-2 text-xs text-gray-500 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs transition-all">
              Full Name
            </label>
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          {/* Photo URL Field */}
          <div className="relative">
            <input
              type="text"
              {...register('photoURL', { 
                required: 'Profile image URL is required',
                pattern: {
                  value: /^(https?:\/\/).+\.(jpg|jpeg|png|gif)$/i,
                  message: 'Please enter a valid image URL'
                }
              })}
              className={`peer w-full px-4 pt-5 pb-2 text-sm placeholder-transparent border rounded-md focus:outline-none focus:ring-2 transition-all ${
                errors.photoURL ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-green-400'
              }`}
              placeholder="Photo URL"
            />
            <label className="absolute left-4 top-2 text-xs text-gray-500 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs transition-all">
              Profile Image URL
            </label>
            {errors.photoURL && <p className="text-red-500 text-sm mt-1">{errors.photoURL.message}</p>}
          </div>

          {/* Email Field */}
          <div className="relative">
            <input
              type="email"
              autoComplete='email'
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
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
              autoComplete='new-password'
              {...register('password', { 
                required: 'Password is required',
                validate: {
                  hasUppercase: value => /[A-Z]/.test(value) || 'At least one uppercase letter',
                  hasLowercase: value => /[a-z]/.test(value) || 'At least one lowercase letter',
                  hasNumber: value => /\d/.test(value) || 'At least one number',
                  isLongEnough: value => value.length >= 6 || 'Minimum 6 characters'
                }
              })}
              onChange={(e) => setPassword(e.target.value)}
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
          </div>

          {/* Password validation feedback */}
          {password && (
            <ul className="text-xs mt-2 space-y-1 ml-2">
              <li className={hasUppercase ? 'text-green-600' : 'text-red-500'}>
                • At least one uppercase letter
              </li>
              <li className={hasLowercase ? 'text-green-600' : 'text-red-500'}>
                • At least one lowercase letter
              </li>
              <li className={hasNumber ? 'text-green-600' : 'text-red-500'}>
                • At least one number
              </li>
              <li className={isLongEnough ? 'text-green-600' : 'text-red-500'}>
                • Minimum 6 characters
              </li>
            </ul>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-md transition"
            disabled={Object.keys(errors).length > 0}
          >
            Register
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
          Sign up with Google
        </button>

        {/* Login Link */}
        <p className="text-center text-sm mt-6 text-gray-600">
          Already have an account?{' '}
          <Link to="/auth/login" className="text-green-600 font-semibold hover:underline">
            Login Now
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;