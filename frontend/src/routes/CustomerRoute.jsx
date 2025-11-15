// src/routes/CustomerRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CustomerRoute({ children }) {
  const { isAuthenticated, role, loading } = useAuth(); // <-- Get loading

  if (loading) {
    // Show a loading message or component while auth state is loading
    return <div>Loading...</div>; 
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return role === 'CUSTOMER' ? children : <Navigate to="/" replace />;
}