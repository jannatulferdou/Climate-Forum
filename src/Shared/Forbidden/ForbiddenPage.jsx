import React from "react";
import Lottie from "lottie-react";
import forbiddenAnimation from "./forbidden.json"; 
import { Link } from "react-router-dom";

const ForbiddenPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-4">
      <div className="w-full max-w-md">
        <Lottie animationData={forbiddenAnimation} loop={true} />
      </div>
      <h1 className="text-3xl font-bold text-yellow-600 mt-4">403 - Forbidden</h1>
      <p className="text-gray-600 mt-2 text-center max-w-md">
        Sorry, you don’t have permission to access this page.
      </p>
      <Link
        to="/"
        className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default ForbiddenPage;
