require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db.js');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const doctorsRoutes = require('./routes/doctors');
const appointmentsRoutes = require('./routes/appointments');
const testValidationRoutes = require('./routes/testValidation');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Global Middlewares
app.use(cors());
app.use(express.json());

// Custom request logger (MUST be before routes)
app.use(requestLogger);

// API Routes
app.use('/api/v1/doctors', doctorsRoutes);
app.use('/api/v1/appointments', appointmentsRoutes);
app.use('/api/v1', testValidationRoutes);

// Root route for sanity check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to MedCare Plus Hospital Appointment API',
    endpoints: {
      doctors: '/api/v1/doctors',
      appointments: '/api/v1/appointments',
      forceError: '/api/v1/force-error',
      testValidation: '/api/v1/test-validation',
    },
  });
});

// Global Error Handler (MUST be registered LAST)
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`[MedCare Plus Server] Running on http://localhost:${PORT}`);
});
