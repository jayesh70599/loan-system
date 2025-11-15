// models/loanOfficer.model.js
import { Schema, model } from 'mongoose';

// Define the LoanOfficer schema according to the PDF
const loanOfficerSchema = new Schema({
  userId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  branch: { 
    type: String 
  }
});

// Create and export the LoanOfficer model
const LoanOfficer = model('LoanOfficer', loanOfficerSchema);

export default LoanOfficer;