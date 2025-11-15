// routes/officer.routes.js
import { Router } from 'express';
// Import both controllers
import { getPendingLoans, reviewLoan } from '../controllers/officer.controller.js';
import { verifyToken, isOfficer } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/loans/pending', [verifyToken, isOfficer], getPendingLoans);

router.post('/loans/:id/review', [verifyToken, isOfficer], reviewLoan); // <-- Add this line

export default router;