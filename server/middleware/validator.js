const { body, validationResult } = require('express-validator');

// Returns validation errors as response
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 50 }),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['candidate', 'recruiter']).withMessage('Invalid role'),
];

const loginRules = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const jobRules = [
  body('title').trim().notEmpty().withMessage('Job title is required'),
  body('company').trim().notEmpty().withMessage('Company is required'),
  body('description').trim().isLength({ min: 50 }).withMessage('Description must be at least 50 characters'),
];

const matchRules = [
  body('jobDescription').trim().isLength({ min: 30 }).withMessage('Job description too short'),
];

// Sanitize string fields - strip HTML/script tags
const sanitize = (str) => {
  if (typeof str !== 'string') return str;
  return str.replace(/<[^>]*>/g, '').replace(/[<>'"]/g, '').trim();
};

module.exports = { validate, registerRules, loginRules, jobRules, matchRules, sanitize };
