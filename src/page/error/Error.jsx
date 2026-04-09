import React from 'react';
import { useNavigate } from 'react-router';


const Error = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      {/* 404 Text */}
      <h1 className="text-7xl font-extrabold text-purple-600">404</h1>

      {/* Message */}
      <p className="text-2xl mt-4 font-semibold text-gray-700">
        Oops! Page Not Found
      </p>

      <p className="text-gray-500 mt-2 text-center max-w-md">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <button
        onClick={() => navigate('/')}
        className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-xl shadow-md hover:bg-purple-700 transition duration-300"
      >
        Go Home
      </button>
    </div>
  );
};

export default Error;
