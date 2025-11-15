// middleware/auth.middleware.js
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

// 1. VERIFY TOKEN MIDDLEWARE
export const verifyToken = (req, res, next) => {
  let token;

  // Check for the authorization header
  const authHeader = req.headers.authorization;

  // Check if header exists and starts with 'Bearer'
  if (authHeader && authHeader.startsWith('Bearer')) {
    try {
      // Get token from header (e.g., "Bearer <token>")
      token = authHeader.split(' ')[1];

      // Verify the token using the secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the user payload to the request object
      // This payload contains { userId, role } as defined in our login controller
      req.user = decoded; 

      next(); // Move to the next middleware or route handler
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  // If no token is found
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// 2. CHECK ROLE: OFFICER
export const isOfficer = (req, res, next) => {
  if (req.user && req.user.role === 'OFFICER') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Officer role required.' });
  }
};

// 3. CHECK ROLE: CUSTOMER
export const isCustomer = (req, res, next) => {
  if (req.user && req.user.role === 'CUSTOMER') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Customer role required.' });
  }
};