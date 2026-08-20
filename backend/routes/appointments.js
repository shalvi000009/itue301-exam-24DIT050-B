const express = require('express');
const router = express.Router();
const appointments = require('../data/appointments');

/**
 * @route   GET /api/v1/appointments
 * @desc    Get all in-memory appointments
 * @access  Public
 */
router.get('/', (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/v1/appointments
 * @desc    Create a new appointment in memory
 * @access  Public
 */
router.post('/', (req, res, next) => {
  try {
    const { patientId, doctorId, date, timeSlot, status, reason } = req.body;

    // Validate required fields
    if (!patientId || !doctorId || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: 'Validation error: patientId, doctorId, date, and timeSlot are required.',
      });
    }

    // Create new appointment object
    const newAppointment = {
      id: `apt-${Date.now()}`,
      patientId,
      doctorId,
      date,
      timeSlot,
      status: status || 'pending',
      reason: reason || '',
      createdAt: new Date().toISOString(),
    };

    appointments.push(newAppointment);

    return res.status(201).json({
      success: true,
      message: 'Appointment created successfully',
      data: newAppointment,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
