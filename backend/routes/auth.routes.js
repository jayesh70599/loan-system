// routes/auth.routes.js
import { Router } from 'express';
// Import both controllers
import { register, login } from '../controllers/auth.controller.js';

const router = Router();

router.post('/register', register);

router.post('/login', login); // <-- Add this line

export default router;