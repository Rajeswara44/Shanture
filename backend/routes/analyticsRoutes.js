const express = require('express');
const router = express.Router();
const {
  getDashboardSummary,
  generateReport,
  getReports,
  getTotalRevenue,
  getTopProducts,
  getTopCustomers,
  getRegionStats,
  getCategoryStats
} = require('../controllers/analyticsController');

// Dashboard summary endpoint
router.get('/dashboard', getDashboardSummary);

// Generate new analytics report
router.post('/reports', generateReport);

// Get analytics reports with pagination
router.get('/reports', getReports);

// Revenue analytics
router.get('/revenue', getTotalRevenue);

// Top products analytics
router.get('/products/top', getTopProducts);

// Top customers analytics
router.get('/customers/top', getTopCustomers);

// Region-wise statistics
router.get('/regions/stats', getRegionStats);

// Category-wise statistics
router.get('/categories/stats', getCategoryStats);

module.exports = router;
