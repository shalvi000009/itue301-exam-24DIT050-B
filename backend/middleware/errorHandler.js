/**
 * Global Error Handling Middleware
 * Must have 4 parameters (err, req, res, next) so Express recognizes it.
 * Never sends raw error objects or stack traces to the client.
 */
const errorHandler = (err, req, res, next) => {
  // Log full error details on the server side
  console.error('[Error Handler Log]:', err);

  // Return clean structured JSON to client
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
  });
};

module.exports = errorHandler;
