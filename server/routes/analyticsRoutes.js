import express from 'express';
import {
  getRevenueAnalytics,
  getSalesAnalytics,
  getCustomerAnalytics,
  getOrderAnalytics,
  getInventoryAnalytics,
  getOverviewAnalytics
} from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/revenue', getRevenueAnalytics);
router.get('/sales', getSalesAnalytics);
router.get('/customers', getCustomerAnalytics);
router.get('/orders', getOrderAnalytics);
router.get('/inventory', getInventoryAnalytics);
router.get('/overview', getOverviewAnalytics);

export default router;
