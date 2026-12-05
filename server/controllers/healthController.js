import mongoose from 'mongoose';
import asyncHandler from '../middleware/asyncHandler.js';

export const getHealth = asyncHandler(async (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
  const health = {
    success: true,
    timestamp: new Date().toISOString(),
    server: {
      status: 'running',
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development'
    },
    database: {
      status: dbStatus,
      name: mongoose.connection.name || 'N/A'
    }
  };

  const statusCode = dbStatus === 'connected' ? 200 : 503;
  res.status(statusCode).json(health);
});
