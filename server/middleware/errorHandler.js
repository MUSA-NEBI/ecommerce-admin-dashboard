const errorHandler = (err, req, res, next) => {
  console.error('Error Handler caught:', err);
  
  const statusCode = err.statusCode || 500;
  
  const response = {
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  };

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    response.message = Object.values(err.errors).map(e => e.message).join(', ');
    return res.status(400).json(response);
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    response.message = `${field} already exists`;
    return res.status(400).json(response);
  }

  // Mongoose cast error
  if (err.name === 'CastError') {
    response.message = 'Invalid ID format';
    return res.status(400).json(response);
  }

  res.status(statusCode).json(response);
};

export default errorHandler;
