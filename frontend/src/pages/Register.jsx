// src/pages/Register.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'CUSTOMER',
    branch: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { name, email, password, role, branch } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    
    if (role === 'OFFICER' && !branch) {
      toast.error('Please fill in the branch name');
      return;
    }

    setLoading(true);
    try {
      const payload = { name, email, password, role };
      if (role === 'OFFICER') {
        payload.branch = branch;
      }

      const res = await api.post('/auth/register', payload);

      toast.success(res.data.message || 'User registered successfully!');
      navigate('/login');

    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Use the container class for layout
    <div className="container" style={{ maxWidth: '400px' }}>
      <h2>Register</h2>
      <form onSubmit={onSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={onChange}
            minLength="6"
            required
          />
        </div>
        <div>
          <label>Register as:</label>
          <select
            name="role"
            value={role}
            onChange={onChange}
          >
            <option value="CUSTOMER">Customer</option>
            <option value="OFFICER">Loan Officer</option>
          </select>
        </div>

        {role === 'OFFICER' && (
          <div>
            <label>Branch Name:</label>
            <input
              type="text"
              name="branch"
              value={branch}
              onChange={onChange}
              required
            />
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
}