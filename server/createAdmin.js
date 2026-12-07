import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import User from './models/User.js';
import connectDB from './config/database.js';

// Fix DNS resolution for MongoDB Atlas on Windows
dns.setDefaultResultOrder('verbatim');

dotenv.config();

const createAdmin = async () => {
  try {
    console.log('\n🔧 Creating Real Administrator Account...\n');
    
    await connectDB();

    const adminEmail = 'musanebi65@gmail.com';
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    
    if (existingAdmin) {
      console.log('⚠️  Admin account already exists!');
      console.log(`📧 Email: ${existingAdmin.email}`);
      console.log(`👤 Name: ${existingAdmin.name}`);
      console.log(`🔑 Role: ${existingAdmin.role}`);
      console.log('\n💡 If you forgot the password, delete this user and run this script again.\n');
      process.exit(0);
    }

    // Create new admin
    const adminPassword = 'Admin@2024'; // You can change this!
    
    const admin = await User.create({
      name: 'Musa Nebi',
      email: adminEmail,
      password: adminPassword,
      role: 'admin'
    });

    console.log('✅ Real Administrator Account Created Successfully!\n');
    console.log('═══════════════════════════════════════════════');
    console.log('📋 ADMIN CREDENTIALS (Save these securely!)');
    console.log('═══════════════════════════════════════════════');
    console.log(`📧 Email:    ${admin.email}`);
    console.log(`🔑 Password: ${adminPassword}`);
    console.log(`👤 Name:     ${admin.name}`);
    console.log(`🔐 Role:     ${admin.role}`);
    console.log('═══════════════════════════════════════════════\n');
    console.log('⚠️  IMPORTANT SECURITY NOTES:');
    console.log('1. Change your password after first login!');
    console.log('2. Delete or secure this script file');
    console.log('3. Never commit passwords to Git\n');
    console.log('🌐 Login at: https://ecommerce-admin-dashboard-musa.vercel.app/store/login\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    process.exit(1);
  }
};

createAdmin();
