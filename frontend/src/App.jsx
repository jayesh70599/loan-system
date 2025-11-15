// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import Layouts & Pages
import Navbar from './components/Navbar';
// We no longer need Home.jsx
import Login from './pages/Login';
import Register from './pages/Register';
import CustomerDashboard from './pages/CustomerDashboard';
import OfficerDashboard from './pages/OfficerDashboard';

// Import Route Wrappers
import CustomerRoute from './routes/CustomerRoute';
import OfficerRoute from './routes/OfficerRoute';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ToastContainer autoClose={3000} />

      <Routes>
        {/* --- Updated Routes --- */}
        {/* Redirect base path "/" to "/login" */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Customer Route */}
        <Route
          path="/dashboard/customer"
          element={
            <CustomerRoute>
              <CustomerDashboard />
            </CustomerRoute>
          }
        />

        {/* Protected Officer Route */}
        <Route
          path="/dashboard/officer"
          element={
            <OfficerRoute>
              <OfficerDashboard />
            </OfficerRoute>
          }
        />

        {/* Catch-all route now also redirects to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;