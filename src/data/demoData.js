// Demo data for the e-commerce admin dashboard

export const kpiData = {
  revenue: {
    value: 124500,
    change: 12.5,
    period: 'vs last month'
  },
  orders: {
    value: 1438,
    change: 8.3,
    period: 'vs last month'
  },
  products: {
    value: 342,
    change: 3.2,
    period: 'vs last month'
  },
  customers: {
    value: 2847,
    change: 15.7,
    period: 'vs last month'
  }
};

export const revenueData = [
  { month: 'Jan', revenue: 45000, orders: 420 },
  { month: 'Feb', revenue: 52000, orders: 485 },
  { month: 'Mar', revenue: 48000, orders: 445 },
  { month: 'Apr', revenue: 61000, orders: 567 },
  { month: 'May', revenue: 55000, orders: 512 },
  { month: 'Jun', revenue: 67000, orders: 623 },
  { month: 'Jul', revenue: 72000, orders: 671 },
  { month: 'Aug', revenue: 68000, orders: 632 },
  { month: 'Sep', revenue: 75000, orders: 698 },
  { month: 'Oct', revenue: 82000, orders: 763 },
  { month: 'Nov', revenue: 88000, orders: 819 },
  { month: 'Dec', revenue: 95000, orders: 884 }
];

export const salesByCategory = [
  { category: 'Electronics', sales: 45000 },
  { category: 'Clothing', sales: 38000 },
  { category: 'Home & Garden', sales: 28000 },
  { category: 'Sports', sales: 22000 },
  { category: 'Books', sales: 18000 },
  { category: 'Toys', sales: 15000 }
];

export const recentOrders = [
  {
    id: 'ORD-2024-1001',
    customer: 'John Anderson',
    product: 'Wireless Headphones',
    amount: 299.99,
    status: 'delivered',
    date: '2024-11-01'
  },
  {
    id: 'ORD-2024-1002',
    customer: 'Sarah Williams',
    product: 'Smart Watch Pro',
    amount: 449.99,
    status: 'shipped',
    date: '2024-11-01'
  },
  {
    id: 'ORD-2024-1003',
    customer: 'Michael Brown',
    product: 'Laptop Stand',
    amount: 79.99,
    status: 'processing',
    date: '2024-11-02'
  },
  {
    id: 'ORD-2024-1004',
    customer: 'Emily Davis',
    product: 'USB-C Hub',
    amount: 54.99,
    status: 'delivered',
    date: '2024-11-02'
  },
  {
    id: 'ORD-2024-1005',
    customer: 'David Wilson',
    product: 'Mechanical Keyboard',
    amount: 159.99,
    status: 'pending',
    date: '2024-11-02'
  }
];

export const topProducts = [
  {
    id: 1,
    name: 'Wireless Headphones Pro',
    category: 'Electronics',
    sales: 342,
    revenue: 102480,
    stock: 45,
    icon: 'headphones'
  },
  {
    id: 2,
    name: 'Smart Watch Ultra',
    category: 'Electronics',
    sales: 287,
    revenue: 129015,
    stock: 23,
    icon: 'watch'
  },
  {
    id: 3,
    name: 'Running Shoes Elite',
    category: 'Sports',
    sales: 256,
    revenue: 38400,
    stock: 67,
    icon: 'shoe'
  },
  {
    id: 4,
    name: 'Laptop Backpack',
    category: 'Accessories',
    sales: 198,
    revenue: 11880,
    stock: 124,
    icon: 'backpack'
  }
];

export const orderStatusData = [
  { status: 'Delivered', count: 842, color: '#10b981' },
  { status: 'Shipped', count: 234, color: '#3b82f6' },
  { status: 'Processing', count: 187, color: '#f59e0b' },
  { status: 'Pending', count: 175, color: '#6b7280' }
];

export const productsList = [
  {
    id: 1,
    name: 'Wireless Headphones Pro',
    sku: 'WHP-001',
    category: 'Electronics',
    price: 299.99,
    stock: 45,
    status: 'active',
    image: 'https://via.placeholder.com/60'
  },
  {
    id: 2,
    name: 'Smart Watch Ultra',
    sku: 'SWU-002',
    category: 'Electronics',
    price: 449.99,
    stock: 23,
    status: 'active',
    image: 'https://via.placeholder.com/60'
  },
  {
    id: 3,
    name: 'Running Shoes Elite',
    sku: 'RSE-003',
    category: 'Sports',
    price: 149.99,
    stock: 67,
    status: 'active',
    image: 'https://via.placeholder.com/60'
  },
  {
    id: 4,
    name: 'Laptop Backpack',
    sku: 'LBP-004',
    category: 'Accessories',
    price: 59.99,
    stock: 124,
    status: 'active',
    image: 'https://via.placeholder.com/60'
  },
  {
    id: 5,
    name: 'Mechanical Keyboard RGB',
    sku: 'MKR-005',
    category: 'Electronics',
    price: 159.99,
    stock: 0,
    status: 'out_of_stock',
    image: 'https://via.placeholder.com/60'
  },
  {
    id: 6,
    name: 'Desk Lamp LED',
    sku: 'DLL-006',
    category: 'Home & Garden',
    price: 39.99,
    stock: 89,
    status: 'active',
    image: 'https://via.placeholder.com/60'
  },
  {
    id: 7,
    name: 'Water Bottle Insulated',
    sku: 'WBI-007',
    category: 'Sports',
    price: 24.99,
    stock: 156,
    status: 'active',
    image: 'https://via.placeholder.com/60'
  },
  {
    id: 8,
    name: 'Yoga Mat Premium',
    sku: 'YMP-008',
    category: 'Sports',
    price: 49.99,
    stock: 3,
    status: 'low_stock',
    image: 'https://via.placeholder.com/60'
  }
];

export const categoriesList = [
  { id: 1, name: 'Electronics', products: 87, status: 'active', description: 'Electronic devices and accessories' },
  { id: 2, name: 'Clothing', products: 124, status: 'active', description: 'Apparel and fashion items' },
  { id: 3, name: 'Home & Garden', products: 56, status: 'active', description: 'Home improvement and garden supplies' },
  { id: 4, name: 'Sports', products: 43, status: 'active', description: 'Sports equipment and fitness gear' },
  { id: 5, name: 'Books', products: 32, status: 'active', description: 'Books and reading materials' },
  { id: 6, name: 'Toys', products: 28, status: 'active', description: 'Toys and games for all ages' },
  { id: 7, name: 'Accessories', products: 45, status: 'active', description: 'Various accessories and add-ons' }
];

export const customersList = [
  {
    id: 1,
    name: 'John Anderson',
    email: 'john.anderson@example.com',
    phone: '+1 (555) 123-4567',
    orders: 24,
    totalSpent: 3450.50,
    status: 'active',
    joinDate: '2023-05-15'
  },
  {
    id: 2,
    name: 'Sarah Williams',
    email: 'sarah.williams@example.com',
    phone: '+1 (555) 234-5678',
    orders: 18,
    totalSpent: 2890.75,
    status: 'active',
    joinDate: '2023-07-22'
  },
  {
    id: 3,
    name: 'Michael Brown',
    email: 'michael.brown@example.com',
    phone: '+1 (555) 345-6789',
    orders: 32,
    totalSpent: 5670.25,
    status: 'active',
    joinDate: '2023-03-10'
  },
  {
    id: 4,
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    phone: '+1 (555) 456-7890',
    orders: 15,
    totalSpent: 2340.00,
    status: 'active',
    joinDate: '2023-09-05'
  },
  {
    id: 5,
    name: 'David Wilson',
    email: 'david.wilson@example.com',
    phone: '+1 (555) 567-8901',
    orders: 8,
    totalSpent: 1120.50,
    status: 'inactive',
    joinDate: '2023-11-18'
  }
];

export const allOrders = [
  {
    id: 'ORD-2024-1001',
    customer: 'John Anderson',
    items: 3,
    amount: 299.99,
    status: 'delivered',
    date: '2024-11-01',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-2024-1002',
    customer: 'Sarah Williams',
    items: 2,
    amount: 449.99,
    status: 'shipped',
    date: '2024-11-01',
    paymentMethod: 'PayPal'
  },
  {
    id: 'ORD-2024-1003',
    customer: 'Michael Brown',
    items: 1,
    amount: 79.99,
    status: 'processing',
    date: '2024-11-02',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-2024-1004',
    customer: 'Emily Davis',
    items: 4,
    amount: 654.99,
    status: 'delivered',
    date: '2024-11-02',
    paymentMethod: 'Debit Card'
  },
  {
    id: 'ORD-2024-1005',
    customer: 'David Wilson',
    items: 2,
    amount: 159.99,
    status: 'pending',
    date: '2024-11-02',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-2024-1006',
    customer: 'Lisa Anderson',
    items: 1,
    amount: 89.99,
    status: 'cancelled',
    date: '2024-10-31',
    paymentMethod: 'PayPal'
  }
];

export const inventoryData = [
  {
    id: 1,
    name: 'Wireless Headphones Pro',
    sku: 'WHP-001',
    category: 'Electronics',
    stock: 45,
    reorderLevel: 20,
    status: 'sufficient',
    lastRestocked: '2024-10-15'
  },
  {
    id: 2,
    name: 'Smart Watch Ultra',
    sku: 'SWU-002',
    category: 'Electronics',
    stock: 23,
    reorderLevel: 25,
    status: 'low',
    lastRestocked: '2024-10-20'
  },
  {
    id: 3,
    name: 'Mechanical Keyboard RGB',
    sku: 'MKR-005',
    category: 'Electronics',
    stock: 0,
    reorderLevel: 15,
    status: 'out',
    lastRestocked: '2024-09-30'
  },
  {
    id: 4,
    name: 'Yoga Mat Premium',
    sku: 'YMP-008',
    category: 'Sports',
    stock: 3,
    reorderLevel: 10,
    status: 'critical',
    lastRestocked: '2024-10-25'
  }
];

export const reviewsList = [
  {
    id: 1,
    product: 'Wireless Headphones Pro',
    customer: 'John Anderson',
    rating: 5,
    comment: 'Excellent sound quality and comfortable to wear for long periods.',
    date: '2024-10-28',
    status: 'approved'
  },
  {
    id: 2,
    product: 'Smart Watch Ultra',
    customer: 'Sarah Williams',
    rating: 4,
    comment: 'Great features but battery life could be better.',
    date: '2024-10-29',
    status: 'approved'
  },
  {
    id: 3,
    product: 'Running Shoes Elite',
    customer: 'Michael Brown',
    rating: 5,
    comment: 'Perfect fit and very comfortable for running.',
    date: '2024-10-30',
    status: 'approved'
  },
  {
    id: 4,
    product: 'Laptop Backpack',
    customer: 'Emily Davis',
    rating: 3,
    comment: 'Good quality but smaller than expected.',
    date: '2024-10-31',
    status: 'pending'
  }
];
