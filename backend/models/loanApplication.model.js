// models/loanApplication.model.js
import { Schema, model } from 'mongoose';

// Define the LoanApplication schema according to the PDF
const loanApplicationSchema = new Schema({
  customerId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Customer', 
    required: true 
  },
  officerId: { 
    type: Schema.Types.ObjectId, 
    ref: 'LoanOfficer' 
  },
  amountRequested: { 
    type: Number, 
    required: true 
  },
  tenureMonths: { 
    type: Number, 
    required: true 
  },
  interestRate: { 
    type: Number 
  },
  status: { 
    type: String, 
    enum: ['PENDING', 'APPROVED', 'REJECTED'], 
    default: 'PENDING' 
  },
  eligibilityScore: { 
    type: Number 
  }
}, { 
  // Enable timestamps (createdAt, updatedAt)
  timestamps: true 
});

// Create and export the LoanApplication model
const LoanApplication = model('LoanApplication', loanApplicationSchema);

export default LoanApplication;