const express = require('express');
const router = express.Router();
const doctors = require('../data/doctors');

/**
 * @route   GET /api/v1/doctors
 * @desc    Get all doctors
 * @access  Public
 */
router.get('/', (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
