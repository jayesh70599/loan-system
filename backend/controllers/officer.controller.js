// /backend/controllers/officer.controller.js
import LoanApplication from '../models/loanApplication.model.js';
import LoanOfficer from '../models/loanOfficer.model.js';

export const getPendingLoans = async (req, res) => {
  try {
    // Find all loans where the status is 'PENDING'
    const pendingLoans = await LoanApplication.find({ status: 'PENDING' })
      .populate('customerId', 'name email income creditScore') // Optional: add customer info
      .sort({ createdAt: 1 }); // Show oldest first

    res.json(pendingLoans);

  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

// Helper function to calculate interest rate based on score
const calculateInterestRate = (score) => {
  if (score >= 0.8) {
    return 5.5; // Excellent score, low rate (e.g., 5.5%)
  } else if (score >= 0.6) {
    return 8.0; // Good score, medium rate (e.g., 8.0%)
  } else if (score >= 0.4) {
    return 12.0; // Fair score, high rate (e.g., 12.0%)
  } else {
    return 15.0; // Poor score, very high rate (e.g., 15.0%)
  }
};

export const reviewLoan = async (req, res) => {
  try {
    // 1. Get loan ID from params
    const { id: loanId } = req.params;
    
    // 2. Get the new status from the request body
    const { status } = req.body; // e.g., "APPROVED" or "REJECTED"

    // 3. Validate the new status
    if (status !== 'APPROVED' && status !== 'REJECTED') {
      return res.status(400).json({ message: 'Invalid status. Must be APPROVED or REJECTED.' });
    }

    // 4. Get the officer's User ID from the token
    const { userId } = req.user;

    // 5. Find the loan application
    const loan = await LoanApplication.findById(loanId);
    if (!loan) {
      return res.status(404).json({ message: 'Loan application not found.' });
    }
    
    // 6. Find the officer's specific document ID
    const officer = await LoanOfficer.findOne({ userId });
    if (!officer) {
      return res.status(404).json({ message: 'Loan officer profile not found.' });
    }

    // 7. Update the loan fields
    loan.status = status;
    loan.officerId = officer._id; // Assign this officer to the loan

    // 8. If approved, calculate and set the interest rate
    if (status === 'APPROVED') {
      // Use the score calculated by the service
      loan.interestRate = calculateInterestRate(loan.eligibilityScore);
    }

    // 9. Save the updated loan
    const updatedLoan = await loan.save();

    res.json({ message: `Loan ${status.toLowerCase()}`, loan: updatedLoan });

  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};