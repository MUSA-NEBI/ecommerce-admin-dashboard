import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import connectDB from './config/database.js';

dotenv.config();

const seedUsers = async () => {
  try {
    await connectDB();

    // Clear existing users
    await User.deleteMany({});

    // Create demo users
    const users = [
      {
        name: 'Admin User',
        email: 'admin@shop.com',
        password: 'admin123',
        role: 'admin'
      },
      {
        name: 'John Customer',
        email: 'customer@shop.com',
        password: 'customer123',
        role: 'customer'
      }
    ];

    await User.create(users);

    console.log('✅ Demo users created successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('Admin: admin@shop.com / admin123');
    console.log('Customer: customer@shop.com / customer123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();
