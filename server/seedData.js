import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category.js';
import Product from './models/Product.js';
import connectDB from './config/database.js';

dotenv.config();

const categories = [
  { name: 'Electronics', description: 'Electronic devices and accessories', status: 'active' },
  { name: 'Clothing', description: 'Apparel and fashion items', status: 'active' },
  { name: 'Home & Garden', description: 'Home improvement and garden supplies', status: 'active' },
  { name: 'Sports', description: 'Sports equipment and fitness gear', status: 'active' },
  { name: 'Books', description: 'Books and reading materials', status: 'active' }
];

const products = [
  {
    name: 'Wireless Headphones Pro',
    sku: 'WHP-001',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life',
    price: 299.99,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    status: 'active',
    categoryName: 'Electronics'
  },
  {
    name: 'Smart Watch Ultra',
    sku: 'SWU-002',
    description: 'Advanced smartwatch with health tracking, GPS, and 7-day battery life',
    price: 449.99,
    stock: 23,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    status: 'active',
    categoryName: 'Electronics'
  },
  {
    name: 'Running Shoes Elite',
    sku: 'RSE-003',
    description: 'Professional running shoes with advanced cushioning and support',
    price: 149.99,
    stock: 67,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    status: 'active',
    categoryName: 'Sports'
  },
  {
    name: 'Laptop Backpack',
    sku: 'LBP-004',
    description: 'Durable laptop backpack with multiple compartments and USB charging port',
    price: 59.99,
    stock: 124,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    status: 'active',
    categoryName: 'Electronics'
  },
  {
    name: 'Mechanical Keyboard RGB',
    sku: 'MKR-005',
    description: 'Gaming mechanical keyboard with RGB lighting and Cherry MX switches',
    price: 159.99,
    stock: 0,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
    status: 'out_of_stock',
    categoryName: 'Electronics'
  },
  {
    name: 'Desk Lamp LED',
    sku: 'DLL-006',
    description: 'Adjustable LED desk lamp with touch controls and multiple brightness levels',
    price: 39.99,
    stock: 89,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    status: 'active',
    categoryName: 'Home & Garden'
  },
  {
    name: 'Water Bottle Insulated',
    sku: 'WBI-007',
    description: 'Stainless steel insulated water bottle keeps drinks cold for 24 hours',
    price: 24.99,
    stock: 156,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    status: 'active',
    categoryName: 'Sports'
  },
  {
    name: 'Yoga Mat Premium',
    sku: 'YMP-008',
    description: 'Eco-friendly yoga mat with excellent grip and cushioning',
    price: 49.99,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    status: 'low_stock',
    categoryName: 'Sports'
  },
  {
    name: 'Classic Cotton T-Shirt',
    sku: 'CCT-009',
    description: 'Premium cotton t-shirt with perfect fit and durability',
    price: 29.99,
    stock: 200,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    status: 'active',
    categoryName: 'Clothing'
  },
  {
    name: 'Garden Tool Set',
    sku: 'GTS-010',
    description: 'Complete garden tool set with ergonomic handles and storage bag',
    price: 79.99,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop',
    status: 'active',
    categoryName: 'Home & Garden'
  }
];

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seed...\n');

    // Connect to database
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Product.deleteMany({});
    await Category.deleteMany({});
    console.log('✅ Existing data cleared\n');

    // Create categories
    console.log('📁 Creating categories...');
    const createdCategories = await Category.insertMany(categories);
    console.log(`✅ Created ${createdCategories.length} categories\n`);

    // Map category names to IDs
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    // Create products with category IDs
    console.log('📦 Creating products...');
    const productsWithCategories = products.map(product => ({
      ...product,
      category: categoryMap[product.categoryName]
    }));

    const createdProducts = await Product.insertMany(productsWithCategories);
    console.log(`✅ Created ${createdProducts.length} products\n`);

    // Display summary
    console.log('📊 Summary:');
    console.log('─'.repeat(50));
    console.log(`Categories: ${createdCategories.length}`);
    createdCategories.forEach(cat => {
      const productCount = createdProducts.filter(p => p.category.toString() === cat._id.toString()).length;
      console.log(`  - ${cat.name}: ${productCount} products`);
    });
    console.log(`\nTotal Products: ${createdProducts.length}`);
    console.log('─'.repeat(50));

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📍 You can now:');
    console.log('   - Visit http://localhost:5176/store to see products');
    console.log('   - Visit http://localhost:5176/ for admin dashboard\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
