// models/customer.model.js
import { Schema, model } from 'mongoose';

// Define the Customer schema according to the PDF
const customerSchema = new Schema({
  userId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  income: { 
    type: Number 
  },
  creditScore: { 
    type: Number 
  }
});

// Create and export the Customer model
const Customer = model('Customer', customerSchema);

export default Customer;