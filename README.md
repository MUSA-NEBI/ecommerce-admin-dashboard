# E-commerce Admin Dashboard

A modern, professional e-commerce admin dashboard built with React, Tailwind CSS, Vite, Node.js, Express, and MongoDB.

## Features

- Dashboard with KPIs, charts, and analytics
- Product management
- Order tracking
- Customer management
- Inventory monitoring
- Reviews management
- Settings
- RESTful API backend
- MongoDB database integration

## Tech Stack

**Frontend:**
- React 19.3.1
- Vite 8.3.5
- Tailwind CSS
- React Router DOM
- Recharts
- Lucide React

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled
- Environment variables with dotenv

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` to `.env`
2. Configure your MongoDB Atlas URI in `.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_uri_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

## Running the Application

**Frontend:**
```bash
npm run dev
```
Open http://localhost:5173/

**Backend:**
```bash
npm run server
```
Server runs on http://localhost:5000/

**Both (separate terminals):**
```bash
# Terminal 1
npm run dev

# Terminal 2
npm run server
```

## API Endpoints

**Health Check:**
- `GET /api/health` - Server and database status

**API Routes (Phase 4):**
- `/api/products` - Product management
- `/api/categories` - Category management
- `/api/customers` - Customer management
- `/api/orders` - Order management
- `/api/reviews` - Review management

## Project Structure

```
├── src/              # Frontend React application
├── server/           # Backend Express server
│   ├── config/       # Database configuration
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   ├── controllers/  # Route controllers
│   ├── middleware/   # Error handling & async wrapper
│   └── services/     # Business logic services
├── public/           # Static assets
└── ...config files
```

## Development Status

✅ Phase 1 - UI Design  
✅ Phase 2 - Database and Backend  
⏳ Phase 3 - Authentication  
⏳ Phase 4 - CRUD Operations  
⏳ Phase 5 - Analytics  
⏳ Phase 6 - Testing and Deployment

