import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Customer from '../models/Customer.js';
import Category from '../models/Category.js';

// @desc    Get date range based on filter
const getDateRange = (filter) => {
  const now = new Date();
  let startDate;

  switch (filter) {
    case 'today':
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    case '7days':
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case '30days':
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case '12months':
      startDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
      break;
    default:
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  }

  return { startDate, endDate: now };
};

// @desc    Get revenue analytics
// @route   GET /api/analytics/revenue
// @access  Private
export const getRevenueAnalytics = async (req, res, next) => {
  try {
    const { filter = '30days' } = req.query;
    const { startDate, endDate } = getDateRange(filter);

    // Get total revenue
    const revenueData = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
          status: { $ne: 'cancelled' }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          totalOrders: { $sum: 1 }
        }
      }
    ]);

    const totalRevenue = revenueData[0]?.totalRevenue || 0;
    const totalOrders = revenueData[0]?.totalOrders || 0;

    // Get previous period for comparison
    const periodLength = endDate - startDate;
    const prevStartDate = new Date(startDate.getTime() - periodLength);
    const prevEndDate = startDate;

    const prevRevenueData = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: prevStartDate, $lt: prevEndDate },
          status: { $ne: 'cancelled' }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' }
        }
      }
    ]);

    const prevRevenue = prevRevenueData[0]?.totalRevenue || 1;
    const revenueChange = prevRevenue > 0 ? ((totalRevenue - prevRevenue) / prevRevenue) * 100 : 0;

    // Get revenue trend data
    let groupByFormat;
    if (filter === 'today') {
      groupByFormat = { $hour: '$createdAt' };
    } else if (filter === '7days' || filter === '30days') {
      groupByFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
    } else {
      groupByFormat = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
    }

    const trendData = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
          status: { $ne: 'cancelled' }
        }
      },
      {
        $group: {
          _id: groupByFormat,
          revenue: { $sum: '$totalAmount' },
          orders: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalRevenue,
        totalOrders,
        revenueChange: parseFloat(revenueChange.toFixed(2)),
        trendData: trendData.map(item => ({
          date: item._id,
          revenue: parseFloat(item.revenue.toFixed(2)),
          orders: item.orders
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get sales analytics
// @route   GET /api/analytics/sales
// @access  Private
export const getSalesAnalytics = async (req, res, next) => {
  try {
    const { filter = '30days' } = req.query;
    const { startDate, endDate } = getDateRange(filter);

    // Get sales by category
    const salesByCategory = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
          status: { $ne: 'cancelled' }
        }
      },
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'products',
          localField: 'items.product',
          foreignField: '_id',
          as: 'productDetails'
        }
      },
      { $unwind: '$productDetails' },
      {
        $lookup: {
          from: 'categories',
          localField: 'productDetails.category',
          foreignField: '_id',
          as: 'categoryDetails'
        }
      },
      { $unwind: '$categoryDetails' },
      {
        $group: {
          _id: '$categoryDetails.name',
          sales: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
          quantity: { $sum: '$items.quantity' }
        }
      },
      {
        $sort: { sales: -1 }
      },
      {
        $limit: 10
      }
    ]);

    // Get best-selling products
    const bestSellingProducts = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
          status: { $ne: 'cancelled' }
        }
      },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product',
          name: { $first: '$items.name' },
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
        }
      },
      {
        $sort: { totalQuantity: -1 }
      },
      {
        $limit: 10
      }
    ]);

    res.json({
      success: true,
      data: {
        salesByCategory: salesByCategory.map(item => ({
          category: item._id,
          sales: parseFloat(item.sales.toFixed(2)),
          quantity: item.quantity
        })),
        bestSellingProducts: bestSellingProducts.map(item => ({
          id: item._id,
          name: item.name,
          quantity: item.totalQuantity,
          revenue: parseFloat(item.totalRevenue.toFixed(2))
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get customer analytics
// @route   GET /api/analytics/customers
// @access  Private
export const getCustomerAnalytics = async (req, res, next) => {
  try {
    const { filter = '30days' } = req.query;
    const { startDate, endDate } = getDateRange(filter);

    // Get total customers
    const totalCustomers = await Customer.countDocuments({ status: 'active' });

    // Get new customers in period
    const newCustomers = await Customer.countDocuments({
      createdAt: { $gte: startDate, $lte: endDate }
    });

    // Get previous period for comparison
    const periodLength = endDate - startDate;
    const prevStartDate = new Date(startDate.getTime() - periodLength);
    const prevEndDate = startDate;

    const prevNewCustomers = await Customer.countDocuments({
      createdAt: { $gte: prevStartDate, $lt: prevEndDate }
    });

    const customerGrowth = prevNewCustomers > 0 
      ? ((newCustomers - prevNewCustomers) / prevNewCustomers) * 100 
      : 0;

    // Get customer growth trend
    let groupByFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
    if (filter === '12months') {
      groupByFormat = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
    }

    const customerTrend = await Customer.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: groupByFormat,
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    // Get top customers by spending
    const topCustomers = await Customer.aggregate([
      {
        $match: {
          status: 'active',
          totalSpent: { $gt: 0 }
        }
      },
      {
        $sort: { totalSpent: -1 }
      },
      {
        $limit: 10
      },
      {
        $project: {
          name: 1,
          email: 1,
          totalSpent: 1,
          orderCount: 1
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalCustomers,
        newCustomers,
        customerGrowth: parseFloat(customerGrowth.toFixed(2)),
        customerTrend: customerTrend.map(item => ({
          date: item._id,
          count: item.count
        })),
        topCustomers: topCustomers.map(customer => ({
          id: customer._id,
          name: customer.name,
          email: customer.email,
          totalSpent: parseFloat(customer.totalSpent.toFixed(2)),
          orderCount: customer.orderCount
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order analytics
// @route   GET /api/analytics/orders
// @access  Private
export const getOrderAnalytics = async (req, res, next) => {
  try {
    const { filter = '30days' } = req.query;
    const { startDate, endDate } = getDateRange(filter);

    // Get order status distribution
    const orderStatusDistribution = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get total orders
    const totalOrders = await Order.countDocuments({
      createdAt: { $gte: startDate, $lte: endDate }
    });

    // Calculate status percentages
    const statusDistribution = orderStatusDistribution.map(item => ({
      status: item._id,
      count: item.count,
      percentage: totalOrders > 0 ? parseFloat(((item.count / totalOrders) * 100).toFixed(2)) : 0
    }));

    // Get order trend
    let groupByFormat = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
    if (filter === '12months') {
      groupByFormat = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
    }

    const orderTrend = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: groupByFormat,
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalOrders,
        statusDistribution,
        orderTrend: orderTrend.map(item => ({
          date: item._id,
          count: item.count
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get inventory analytics
// @route   GET /api/analytics/inventory
// @access  Private
export const getInventoryAnalytics = async (req, res, next) => {
  try {
    // Get total products
    const totalProducts = await Product.countDocuments({ status: { $ne: 'inactive' } });

    // Get low stock products (stock < 10)
    const lowStockProducts = await Product.countDocuments({
      stock: { $gt: 0, $lt: 10 },
      status: { $ne: 'inactive' }
    });

    // Get out of stock products
    const outOfStockProducts = await Product.countDocuments({
      stock: 0,
      status: { $ne: 'inactive' }
    });

    // Calculate total inventory value
    const inventoryValue = await Product.aggregate([
      {
        $match: {
          status: { $ne: 'inactive' }
        }
      },
      {
        $group: {
          _id: null,
          totalValue: { $sum: { $multiply: ['$price', '$stock'] } }
        }
      }
    ]);

    // Get products by category
    const productsByCategory = await Product.aggregate([
      {
        $match: {
          status: { $ne: 'inactive' }
        }
      },
      {
        $lookup: {
          from: 'categories',
          localField: 'category',
          foreignField: '_id',
          as: 'categoryDetails'
        }
      },
      { $unwind: '$categoryDetails' },
      {
        $group: {
          _id: '$categoryDetails.name',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Get low stock product details
    const lowStockDetails = await Product.find({
      stock: { $gt: 0, $lt: 10 },
      status: { $ne: 'inactive' }
    })
      .select('name sku stock price')
      .populate('category', 'name')
      .limit(10)
      .sort({ stock: 1 });

    res.json({
      success: true,
      data: {
        totalProducts,
        lowStockProducts,
        outOfStockProducts,
        inventoryValue: parseFloat((inventoryValue[0]?.totalValue || 0).toFixed(2)),
        productsByCategory: productsByCategory.map(item => ({
          category: item._id,
          count: item.count
        })),
        lowStockDetails: lowStockDetails.map(product => ({
          id: product._id,
          name: product.name,
          sku: product.sku,
          stock: product.stock,
          price: product.price,
          category: product.category?.name || 'N/A'
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get overview analytics (for dashboard)
// @route   GET /api/analytics/overview
// @access  Private
export const getOverviewAnalytics = async (req, res, next) => {
  try {
    const { filter = '30days' } = req.query;
    const { startDate, endDate } = getDateRange(filter);

    // Revenue
    const revenueData = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
          status: { $ne: 'cancelled' }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          totalOrders: { $sum: 1 }
        }
      }
    ]);

    // Customers
    const totalCustomers = await Customer.countDocuments({ status: 'active' });
    const newCustomers = await Customer.countDocuments({
      createdAt: { $gte: startDate, $lte: endDate }
    });

    // Products
    const totalProducts = await Product.countDocuments({ status: { $ne: 'inactive' } });

    // Calculate changes (comparing to previous period)
    const periodLength = endDate - startDate;
    const prevStartDate = new Date(startDate.getTime() - periodLength);
    const prevEndDate = startDate;

    const prevRevenueData = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: prevStartDate, $lt: prevEndDate },
          status: { $ne: 'cancelled' }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          totalOrders: { $sum: 1 }
        }
      }
    ]);

    const currentRevenue = revenueData[0]?.totalRevenue || 0;
    const currentOrders = revenueData[0]?.totalOrders || 0;
    const prevRevenue = prevRevenueData[0]?.totalRevenue || 1;
    const prevOrders = prevRevenueData[0]?.totalOrders || 1;

    const revenueChange = prevRevenue > 0 ? ((currentRevenue - prevRevenue) / prevRevenue) * 100 : 0;
    const ordersChange = prevOrders > 0 ? ((currentOrders - prevOrders) / prevOrders) * 100 : 0;

    res.json({
      success: true,
      data: {
        revenue: {
          value: parseFloat(currentRevenue.toFixed(2)),
          change: parseFloat(revenueChange.toFixed(2))
        },
        orders: {
          value: currentOrders,
          change: parseFloat(ordersChange.toFixed(2))
        },
        customers: {
          value: totalCustomers,
          newCustomers
        },
        products: {
          value: totalProducts
        }
      }
    });
  } catch (error) {
    next(error);
  }
};
