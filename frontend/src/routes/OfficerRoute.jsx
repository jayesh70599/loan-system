// src/routes/OfficerRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function OfficerRoute({ children }) {
  const { isAuthenticated, role, loading } = useAuth(); // <-- Get loading

  if (loading) {
    // Show a loading message or component while auth state is loading
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return role === 'OFFICER' ? children : <Navigate to="/" replace />;
}