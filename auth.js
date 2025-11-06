const express = require('express');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const User = require('../models/User');

const router = express.Router();

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Email transporter setup
const transporter = nodemailer.createTransporter({
     service: 'gmail',
     auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
     }
});

// Register
router.post('/signup', async (req, res) => {
     try {
          const { name, email, password } = req.body;

          // Check if user already exists
          const existingUser = await User.findOne({ email });
          if (existingUser) {
               return res.status(400).json({ message: 'User already exists' });
          }

          // Create new user
          const user = new User({ name, email, password });
          await user.save();

          // Generate JWT token
          const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });

          res.status(201).json({
               message: 'User created successfully',
               token,
               user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
               }
          });
     } catch (error) {
          res.status(500).json({ message: 'Server error', error: error.message });
     }
});

// Login
router.post('/login', async (req, res) => {
     try {
          const { email, password } = req.body;

          // Find user
          const user = await User.findOne({ email });
          if (!user) {
               return res.status(400).json({ message: 'Invalid credentials' });
          }

          // Check password
          const isMatch = await user.comparePassword(password);
          if (!isMatch) {
               return res.status(400).json({ message: 'Invalid credentials' });
          }

          // Generate JWT token
          const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });

          res.json({
               message: 'Login successful',
               token,
               user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
               }
          });
     } catch (error) {
          res.status(500).json({ message: 'Server error', error: error.message });
     }
});

// Forgot Password
router.post('/forgot-password', async (req, res) => {
     try {
          const { email } = req.body;

          const user = await User.findOne({ email });
          if (!user) {
               return res.status(404).json({ message: 'User not found' });
          }

          // Generate reset token
          const resetToken = crypto.randomBytes(20).toString('hex');
          user.resetPasswordToken = resetToken;
          user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
          await user.save();

          // Send email
          const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password/${resetToken}`;

          const mailOptions = {
               to: user.email,
               from: process.env.EMAIL_USER,
               subject: 'Quiz App Password Reset',
               html: `
        <h2>Password Reset Request</h2>
        <p>You requested a password reset for your Quiz App account.</p>
        <p>Click the link below to reset your password:</p>
        <a href="${resetUrl}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reset Password</a>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `
          };

          await transporter.sendMail(mailOptions);

          res.json({ message: 'Password reset email sent' });
     } catch (error) {
          res.status(500).json({ message: 'Server error', error: error.message });
     }
});

// Reset Password
router.post('/reset-password/:token', async (req, res) => {
     try {
          const { token } = req.params;
          const { password } = req.body;

          const user = await User.findOne({
               resetPasswordToken: token,
               resetPasswordExpires: { $gt: Date.now() }
          });

          if (!user) {
               return res.status(400).json({ message: 'Invalid or expired token' });
          }

          user.password = password;
          user.resetPasswordToken = undefined;
          user.resetPasswordExpires = undefined;
          await user.save();

          res.json({ message: 'Password reset successful' });
     } catch (error) {
          res.status(500).json({ message: 'Server error', error: error.message });
     }
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
     const authHeader = req.headers['authorization'];
     const token = authHeader && authHeader.split(' ')[1];

     if (!token) {
          return res.status(401).json({ message: 'Access token required' });
     }

     jwt.verify(token, JWT_SECRET, (err, user) => {
          if (err) {
               return res.status(403).json({ message: 'Invalid token' });
          }
          req.user = user;
          next();
     });
};

// Get user profile
router.get('/profile', authenticateToken, async (req, res) => {
     try {
          const user = await User.findById(req.user.userId).select('-password');
          res.json(user);
     } catch (error) {
          res.status(500).json({ message: 'Server error', error: error.message });
     }
});

module.exports = router;