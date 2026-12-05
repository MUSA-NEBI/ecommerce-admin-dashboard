import dotenv from 'dotenv';
import mongoose from 'mongoose';
import dns from 'dns';
import Order from './models/Order.js';
import Customer from './models/Customer.js';
import Product from './models/Product.js';

// Fix DNS resolution
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('verbatim');
}
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

dotenv.config();

const connectDB = async () => {
  try {
    const options = {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4
    };
    await mongoose.connect(process.env.MONGODB_URI, options);
    console.log('✓ MongoDB Connected');
  } catch (error) {
    console.error('✗ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

const getRandomDate = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
  return date;
};

const seedOrders = async () => {
  try {
    await connectDB();

    // Get existing customers and products
    const customers = await Customer.find().limit(6);
    const products = await Product.find({ stock: { $gt: 0 } }).limit(10);

    if (customers.length === 0 || products.length === 0) {
      console.log('⚠ No customers or products found. Run seedData.js first.');
      process.exit(0);
    }

    console.log(`Found ${customers.length} customers and ${products.length} products`);

    const orders = [];
    const statuses = ['pending', 'processing', 'shipped', 'delivered'];
    const paymentMethods = ['Credit Card', 'Debit Card', 'PayPal', 'Cash'];

    // Create 20 orders spread over the last 30 days
    for (let i = 0; i < 20; i++) {
      const customer = customers[Math.floor(Math.random() * customers.length)];
      const numItems = Math.floor(Math.random() * 3) + 1; // 1-3 items per order
      const orderItems = [];
      let totalAmount = 0;

      // Select random products for this order
      const selectedProducts = [];
      for (let j = 0; j < numItems; j++) {
        let product;
        do {
          product = products[Math.floor(Math.random() * products.length)];
        } while (selectedProducts.includes(product._id.toString()));
        
        selectedProducts.push(product._id.toString());
        const quantity = Math.floor(Math.random() * 3) + 1;
        
        orderItems.push({
          product: product._id,
          name: product.name,
          quantity,
          price: product.price
        });

        totalAmount += product.price * quantity;
      }

      const daysAgo = Math.floor(Math.random() * 30);
      const createdAt = getRandomDate(daysAgo);
      
      orders.push({
        customer: customer._id,
        items: orderItems,
        totalAmount,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
        paymentStatus: Math.random() > 0.2 ? 'paid' : 'pending',
        shippingAddress: customer.address,
        createdAt,
        updatedAt: createdAt
      });
    }

    // Clear existing orders (except the real ones created today)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    await Order.deleteMany({ createdAt: { $lt: today } });
    console.log('✓ Cleared old sample orders');

    // Insert new orders one by one to trigger pre-save hooks
    const insertedOrders = [];
    for (const orderData of orders) {
      const order = await Order.create(orderData);
      insertedOrders.push(order);
    }
    console.log(`✓ Created ${insertedOrders.length} sample orders`);

    // Update customer stats
    for (const customer of customers) {
      const customerOrders = await Order.find({ customer: customer._id });
      const totalSpent = customerOrders.reduce((sum, order) => sum + order.totalAmount, 0);
      
      await Customer.findByIdAndUpdate(customer._id, {
        orderCount: customerOrders.length,
        totalSpent
      });
    }
    console.log('✓ Updated customer statistics');

    // Display summary
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    console.log(`\n📊 Sample Data Summary:`);
    console.log(`   Orders Created: ${orders.length}`);
    console.log(`   Total Revenue: $${totalRevenue.toFixed(2)}`);
    console.log(`   Date Range: Last 30 days`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding orders:', error);
    process.exit(1);
  }
};

seedOrders();
