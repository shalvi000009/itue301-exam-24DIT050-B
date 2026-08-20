const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');

/**
 * @route   GET /api/v1/force-error
 * @desc    Test endpoint that deliberately throws an unhandled error to verify 500 error handler
 * @access  Public
 */
router.get('/force-error', (req, res, next) => {
  try {
    throw new Error('Simulated critical server failure for testing errorHandler middleware');
  } catch (error) {
    // Forward error to global error handler
    next(error);
  }
});

/**
 * @route   POST /api/v1/test-validation
 * @desc    Deliberately attempts invalid Mongoose write to demonstrate Mongoose ValidationError handling
 * @access  Public
 */
router.post('/test-validation', async (req, res, next) => {
  try {
    // Intentionally construct an invalid Patient document (invalid bloodGroup enum "Z+")
    const invalidPatient = new Patient({
      name: 'John Doe',
      email: 'john.invalid@example.com',
      bloodGroup: 'Z+', // Invalid blood group enum value
      age: 25,
    });

    // Validate without saving to trigger Mongoose ValidationError
    await invalidPatient.validate();

    res.status(200).json({
      success: true,
      message: 'Validation surprisingly passed',
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      // Build a clean, formatted error message from err.errors
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: `Validation failed: ${messages.join(', ')}`,
      });
    }
    next(err);
  }
});

module.exports = router;
