import mongoose from 'mongoose';
import dns from 'dns';

// Fix DNS resolution for MongoDB Atlas SRV records on Windows
// Use system DNS resolver instead of Node.js default (c-ares)
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('verbatim');
}

// Set reliable DNS servers (Google DNS) for better SRV record resolution
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn('⚠ MongoDB URI not configured. Please set MONGODB_URI in .env file');
      console.warn('⚠ Server running without database connection');
      return null;
    }

    console.log('🔄 Attempting MongoDB connection...');

    // MongoDB connection options optimized for Atlas SRV connections
    const options = {
      // Increased timeout for DNS resolution
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      // Use IPv4 to avoid IPv6 DNS issues
      family: 4
    };

    const conn = await mongoose.connect(process.env.MONGODB_URI, options);
    
    console.log(`✓ MongoDB Connected: ${conn.connection.host}`);
    
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

    return conn;
  } catch (error) {
    console.error('✗ Error connecting to MongoDB:', error.message);
    console.error('Full error:', error);
    console.warn('⚠ Server running without database connection');
    console.warn('⚠ Please configure MONGODB_URI with your MongoDB Atlas connection string');
    return null;
  }
};

export default connectDB;
