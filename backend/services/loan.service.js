// services/loan.service.js
import LoanApplication from '../models/loanApplication.model.js';
// import Customer from '../models/customer.model.js';

// --- Helper function for normalization (as per PDF) ---
// Normalizes a value from a given range to a 0-1 scale
function normalize(value, min, max) {
  if (value <= min) return 0;
  if (value >= max) return 1;
  return (value - min) / (max - min);
}

export const evaluateLoan = async (applicationId) => {
  try {
    // 1. Fetch application and linked customer data [cite: 70]
    const application = await LoanApplication.findById(applicationId)
      .populate({
        path: 'customerId',
        select: 'income creditScore' // We only need these fields
      });

    if (!application) {
      console.error(`Loan application ${applicationId} not found for evaluation.`);
      return;
    }

    const { income, creditScore } = application.customerId;

    // --- Define normalization ranges ---

    const MIN_INCOME = 20000;
    const MAX_INCOME = 500000;
    const MIN_SCORE = 300;
    const MAX_SCORE = 850;

    // 2. Compute score 
    const incomeNorm = normalize(income, MIN_INCOME, MAX_INCOME);
    const creditScoreNorm = normalize(creditScore, MIN_SCORE, MAX_SCORE);
    
    // (0.6 * creditScoreNorm) + (0.4 * incomeNorm)
    const score = (0.6 * creditScoreNorm) + (0.4 * incomeNorm);
    const finalScore = Math.round(score * 100) / 100; // Round to 2 decimal places

    // 3. Update eligibilityScore and status fields 
    application.eligibilityScore = finalScore;
    // We leave the status as 'PENDING' for the officer to review.
    
    await application.save();
    console.log(`Loan ${applicationId} evaluated. Score: ${finalScore}`);

  } catch (error) {
    console.error(`Error in evaluateLoan service: ${error.message}`);
  }
};