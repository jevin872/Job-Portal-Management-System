const { body, validationResult } = require('express-validator');

exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

exports.registerValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
  body('profile.firstName').trim().notEmpty(),
  body('profile.lastName').trim().notEmpty(),
  body('role').isIn(['jobseeker', 'employer'])
];

exports.loginValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
];

exports.jobValidation = [
  body('title').trim().notEmpty(),
  body('description').trim().isLength({ min: 50 }),
  body('location').trim().notEmpty(),
  body('jobType').isIn(['full-time', 'part-time', 'contract', 'internship', 'remote']),
  body('experienceLevel').isIn(['entry', 'mid', 'senior', 'lead'])
];
