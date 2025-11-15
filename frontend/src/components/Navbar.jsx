// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully.');
    navigate('/login');
  };

  // All inline styles are removed.
  // The 'nav' tag and its children (<a>, <button>)
  // are now styled by src/index.css
  return (
    <nav>
      <div>
        <Link to="/">
          Loan System
        </Link>
      </div>

      <div>
        {isAuthenticated ? (
          <>
            {role === 'CUSTOMER' && (
              <Link to="/dashboard/customer">
                My Dashboard
              </Link>
            )}
            {role === 'OFFICER' && (
              <Link to="/dashboard/officer">
                Officer Dashboard
              </Link>
            )}
            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>
            <Link to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}