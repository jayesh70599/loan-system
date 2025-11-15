// controllers/loan.controller.js
import LoanApplication from '../models/loanApplication.model.js';
import Customer from '../models/customer.model.js';
import { evaluateLoan } from '../services/loan.service.js';


// /backend/controllers/loan.controller.js

// ... (imports remain the same) ...

export const applyForLoan = async (req, res) => {
  try {
    // 1. Get ALL data from request body
    const { amountRequested, tenureMonths, income, creditScore } = req.body;
    
    // 2. Get userId from the verified token
    const { userId } = req.user;

    // 3. Find the Customer and UPDATE their financial info
    // This is the most important new step
    const customer = await Customer.findOneAndUpdate(
      { userId },
      { 
        income: income, 
        creditScore: creditScore 
      },
      { new: true, upsert: true } // 'new: true' returns the updated doc
    );

    if (!customer) {
      return res.status(404).json({ message: 'Customer profile not found.' });
    }

    // 4. Create new loan application (now linked to an updated customer)
    const newApplication = new LoanApplication({
      customerId: customer._id,
      amountRequested,
      tenureMonths,
      status: 'PENDING'
    });

    await newApplication.save();

    // 5. Trigger the evaluation logic
    // This will now work because the customer has income/score
    evaluateLoan(newApplication._id); 
    
    // 6. Send response
    res.status(201).json({
      loanId: newApplication._id,
      message: 'Loan application submitted.'
    });

  } catch (error)
 {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

// ... (rest of the controller functions remain the same) ...

export const getLoanStatus = async (req, res) => {
  try {
    // 1. Get loan ID from params
    const { id: loanId } = req.params;
    
    // 2. Get user info from token
    const { userId, role } = req.user;

    // 3. Find the loan application
    const loan = await LoanApplication.findById(loanId);
    if (!loan) {
      return res.status(404).json({ message: 'Loan application not found' });
    }

    // 4. Security Check: Ensure this user is allowed to see this loan
    if (role === 'CUSTOMER') {
      const customer = await Customer.findOne({ userId });
      // Check if the loan's customerId matches the logged-in customer's ID
      if (!customer || loan.customerId.toString() !== customer._id.toString()) {
        return res.status(403).json({ message: 'Access denied.' });
      }
    }
    // (If role is 'OFFICER', we'll allow access)

    [cite_start]// 5. Send response as per PDF [cite: 96]
    res.json({
      status: loan.status,
      eligibilityScore: loan.eligibilityScore
    });

  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

export const getMyLoans = async (req, res) => {
  try {
    // 1. Get userId from token
    const { userId } = req.user;

    // 2. Find the Customer document
    const customer = await Customer.findOne({ userId });
    if (!customer) {
      return res.status(404).json({ message: 'Customer profile not found.' });
    }

    // 3. Find all loans for this customer
    const loans = await LoanApplication.find({ customerId: customer._id })
      .sort({ createdAt: -1 }); // Show newest first

    res.json(loans);

  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};