// index.js
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import loanRoutes from './routes/loan.routes.js';
import officerRoutes from './routes/officer.routes.js'; // Import officer routes


// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON request bodies

// --- Define Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/officer', officerRoutes); // <-- Add this line

// Simple test route
app.get('/', (req, res) => {
  res.send('Loan System API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});