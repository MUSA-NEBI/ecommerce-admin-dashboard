# Production Database Setup Guide

## Problem Diagnosis

Your deployed application has these issues:

1. ✅ **Frontend Code:** Working correctly (deployed on Vercel)
2. ✅ **Backend API:** Running correctly (deployed on Render)
3. ✅ **Database Connection:** MongoDB Atlas connected successfully
4. ❌ **Database Data:** Empty! No users, products, or categories

## Why This Happens

- **Local Development:** You have seed data in your local MongoDB
- **Production:** Your Render backend connects to a different MongoDB Atlas database that is empty
- **Result:** 
  - Login fails (no admin@shop.com user exists)
  - Store shows 0 products (no products seeded)
  - Registration works but redirects to empty store

## Solution: Seed Production Database

You have 3 seed scripts:
- `server/seedUsers.js` - Creates demo admin and customer accounts
- `server/seedData.js` - Creates categories and products
- `server/seedOrders.js` - Creates sample orders

### Option 1: Run Seed Scripts via Render Shell (Recommended)

1. **Go to your Render Dashboard:**
   - https://dashboard.render.com
   - Select your backend service

2. **Open Shell:**
   - Click "Shell" tab on the left
   - Wait for shell to connect

3. **Run seed commands:**
   ```bash
   # Seed users (admin and customer)
   node seedUsers.js
   
   # Seed products and categories
   node seedData.js
   
   # Seed sample orders (optional)
   node seedOrders.js
   ```

4. **Verify:**
   - You should see success messages
   - Try logging in with: admin@shop.com / admin123

### Option 2: Create API Endpoint for Seeding

Add a protected seed endpoint to your backend:

1. **Create `server/controllers/seedController.js`:**
```javascript
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import Order from '../models/Order.js';

export const seedDatabase = async (req, res) => {
  try {
    // Only allow in development or with special key
    if (process.env.NODE_ENV === 'production' && req.headers['x-seed-key'] !== process.env.SEED_KEY) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});

    // Create users
    const users = await User.create([
      { name: 'Admin User', email: 'admin@shop.com', password: 'admin123', role: 'admin' },
      { name: 'John Customer', email: 'customer@shop.com', password: 'customer123', role: 'customer' }
    ]);

    // Create categories
    const categories = await Category.create([
      { name: 'Electronics', description: 'Electronic devices', status: 'active' },
      { name: 'Clothing', description: 'Apparel and fashion', status: 'active' },
      { name: 'Sports', description: 'Sports equipment', status: 'active' }
    ]);

    // Create products (use category IDs)
    await Product.create([
      {
        name: 'Wireless Headphones Pro',
        sku: 'WHP-001',
        price: 299.99,
        stock: 45,
        category: categories[0]._id,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        status: 'active'
      },
      // Add more products...
    ]);

    res.json({ 
      success: true, 
      message: 'Database seeded successfully',
      data: {
        users: users.length,
        categories: categories.length,
        products: await Product.countDocuments()
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

2. **Add route in `server/server.js`:**
```javascript
import { seedDatabase } from './controllers/seedController.js';

// Add this route (protected)
app.post('/api/seed', seedDatabase);
```

3. **Call via Postman or curl:**
```bash
curl -X POST https://ecommerce-admin-dashboard-api.onrender.com/api/seed \
  -H "x-seed-key: YOUR_SECRET_KEY"
```

### Option 3: Use MongoDB Compass or Atlas GUI

1. **Export data from local MongoDB:**
   - Use MongoDB Compass
   - Connect to your local database
   - Export each collection (users, products, categories) as JSON

2. **Import to Atlas:**
   - Open MongoDB Atlas dashboard
   - Browse Collections
   - Click "Insert Document"
   - Paste JSON data

## Expected Result After Seeding

✅ **Login page works with demo credentials:**
- Admin: admin@shop.com / admin123
- Customer: customer@shop.com / customer123

✅ **Store page shows products:**
- Multiple product cards visible
- Categories functional
- Products can be added to cart

✅ **Admin dashboard works:**
- Can view/manage products
- Can view orders
- All features functional

## Quick Verification

After seeding, test these:

1. **Login Test:**
   - Go to: https://ecommerce-admin-dashboard-musa.vercel.app/store/login
   - Use: admin@shop.com / admin123
   - Should redirect to store with products visible

2. **Products Test:**
   - Go to: https://ecommerce-admin-dashboard-musa.vercel.app/store
   - Should see multiple product cards
   - Should show "Showing X products"

3. **Admin Test:**
   - Login as admin
   - Go to: https://ecommerce-admin-dashboard-musa.vercel.app/
   - Should see dashboard with data

## Notes

- **Seed scripts use MongoDB connection from `.env`**
- **Make sure your Render backend has correct `MONGODB_URI` environment variable**
- **If using Option 1, run from Render shell (not locally)**
- **If running locally, temporarily change `.env` to use production MongoDB URI**

## Troubleshooting

**If seed script fails:**
1. Check MongoDB Atlas connection string in Render environment variables
2. Verify IP whitelist in MongoDB Atlas (allow all: 0.0.0.0/0 for Render)
3. Check if collections are created (even if empty) in Atlas dashboard

**If login still fails after seeding:**
1. Verify user was created: Check Users collection in MongoDB Atlas
2. Check password hashing: Ensure User model has password hashing middleware
3. Test backend directly: `curl https://ecommerce-admin-dashboard-api.onrender.com/api/auth/login`

**If products don't show:**
1. Verify products were created: Check Products collection
2. Check API call: Open browser DevTools > Network > look for /api/products
3. Verify CORS settings in backend
