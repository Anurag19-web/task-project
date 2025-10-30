// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-indigo-600 text-white flex justify-between items-center px-6 py-3 shadow">
      <h1 className="text-lg font-bold">AccountApp</h1>
      <div className="flex gap-4">
        {user ? (
          <>
            <Link to="/profile" className="hover:text-indigo-200">
              Profile
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-indigo-200">
              Login
            </Link>
            <Link to="/register" className="hover:text-indigo-200">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
