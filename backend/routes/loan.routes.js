// routes/loan.routes.js
import { Router } from 'express';
// Import all three controllers
import { 
  applyForLoan, 
  getLoanStatus, 
  getMyLoans 
} from '../controllers/loan.controller.js';
// Import middleware
import { verifyToken, isCustomer } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/apply', [verifyToken, isCustomer], applyForLoan);

router.get('/my-loans', [verifyToken, isCustomer], getMyLoans);

router.get('/:id/status', verifyToken, getLoanStatus); 

export default router;