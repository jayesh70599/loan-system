// /backend/controllers/auth.controller.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import Customer from '../models/customer.model.js';
import LoanOfficer from '../models/loanOfficer.model.js';

export const register = async (req, res) => {
  try {
    // 1. Get data from request body, including branch
    const { name, email, password, role, branch } = req.body;

    // 2. Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 3. Hash the password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 4. Create new User
    user = new User({
      name,
      email,
      passwordHash,
      role
    });
    
    await user.save();

    // 5. Create role-specific document (Customer or Officer)
    if (role === 'CUSTOMER') {
      const customer = new Customer({
        userId: user._id
      });
      await customer.save();
    } else if (role === 'OFFICER') {
      // 6. Save branch if user is an officer
      const officer = new LoanOfficer({
        userId: user._id,
        branch: branch // Save the branch name
      });
      await officer.save();
    } else {
      // This should ideally be caught by schema validation
      return res.status(400).json({ message: 'Invalid role specified' });
    }

    // 7. Send successful response
    res.status(201).json({ 
      message: 'User registered successfully', 
      userId: user._id 
    });

  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

export const login = async (req, res) => {
  try {
    // 1. Get credentials from request body
    const { email, password } = req.body;

    // 2. Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // 3. Compare password with passwordHash
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // 4. Create JWT payload
    const payload = {
      userId: user._id,
      role: user.role
    };

    // 5. Sign the token
    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' } // Token expires in 1 hour
    );

    // 6. Send successful response with token
    res.json({
      token,
      userId: user._id,
      role: user.role
    });

  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};