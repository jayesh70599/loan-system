// models/user.model.js
import { Schema, model } from 'mongoose';

// Define the User schema according to the PDF
const userSchema = new Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  passwordHash: { 
    type: String, 
    required: true 
  },
  role: { 
    type: String, 
    enum: ['CUSTOMER', 'OFFICER'], 
    required: true 
  }
}, { 
  // Enable timestamps (createdAt, updatedAt)
  timestamps: true 
});

// Create and export the User model
const User = model('User', userSchema);

export default User;