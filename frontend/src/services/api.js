// src/services/api.js
import axios from 'axios';

// 1. Create the axios instance
const api = axios.create({
  // Set the base URL for all API requests
  baseURL: 'http://localhost:5001/api', // Adjust port if yours is different
});

// 2. Add a request interceptor
api.interceptors.request.use(
  (config) => {
    // Get user data from local storage
    const userString = localStorage.getItem('loanUser');
    
    if (userString) {
      const user = JSON.parse(userString);
      const token = user?.token;

      // If a token exists, add it to the Authorization header
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;