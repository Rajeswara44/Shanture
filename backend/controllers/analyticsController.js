const AggregationService = require('../utils/aggregationService');
const AnalyticsReport = require('../models/AnalyticsReport');
const moment = require('moment');

// Validation helper
const validateDateRange = (startDate, endDate) => {
  const start = moment(startDate);
  const end = moment(endDate);

  if (!start.isValid() || !end.isValid()) {
    throw new Error('Invalid date format');
  }

  if (start.isAfter(end)) {
    throw new Error('Start date cannot be after end date');
  }

  if (end.diff(start, 'days') > 365) {
    throw new Error('Date range cannot exceed 1 year');
  }

  return { start, end };
};

// Get dashboard summary
const getDashboardSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date and end date are required'
      });
    }

    const { start, end } = validateDateRange(startDate, endDate);

    const summary = await AggregationService.getDashboardSummary(
      start.toDate(),
      end.toDate()
    );

    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    console.error('Error getting dashboard summary:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

// Generate analytics report
const generateReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date and end date are required'
      });
    }

    const { start, end } = validateDateRange(startDate, endDate);

    const report = await AggregationService.generateAnalyticsReport(
      start.toDate(),
      end.toDate()
    );

    res.status(201).json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error generating report:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

// Get analytics reports with pagination
const getReports = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await AggregationService.getAnalyticsReports(page, limit);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error getting reports:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

// Get total revenue
const getTotalRevenue = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date and end date are required'
      });
    }

    const { start, end } = validateDateRange(startDate, endDate);

    const revenueData = await AggregationService.calculateTotalRevenue(
      start.toDate(),
      end.toDate()
    );

    res.json({
      success: true,
      data: revenueData
    });
  } catch (error) {
    console.error('Error getting total revenue:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

// Get top products
const getTopProducts = async (req, res) => {
  try {
    const { startDate, endDate, limit = 10 } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date and end date are required'
      });
    }

    const { start, end } = validateDateRange(startDate, endDate);

    const products = await AggregationService.getTopProducts(
      start.toDate(),
      end.toDate(),
      parseInt(limit)
    );

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Error getting top products:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

// Get top customers
const getTopCustomers = async (req, res) => {
  try {
    const { startDate, endDate, limit = 10 } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date and end date are required'
      });
    }

    const { start, end } = validateDateRange(startDate, endDate);

    const customers = await AggregationService.getTopCustomers(
      start.toDate(),
      end.toDate(),
      parseInt(limit)
    );

    res.json({
      success: true,
      data: customers
    });
  } catch (error) {
    console.error('Error getting top customers:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

// Get region-wise statistics
const getRegionStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date and end date are required'
      });
    }

    const { start, end } = validateDateRange(startDate, endDate);

    const stats = await AggregationService.getRegionWiseStats(
      start.toDate(),
      end.toDate()
    );

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error getting region statistics:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

// Get category-wise statistics
const getCategoryStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'Start date and end date are required'
      });
    }

    const { start, end } = validateDateRange(startDate, endDate);

    const stats = await AggregationService.getCategoryWiseStats(
      start.toDate(),
      end.toDate()
    );

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error getting category statistics:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

module.exports = {
  getDashboardSummary,
  generateReport,
  getReports,
  getTotalRevenue,
  getTopProducts,
  getTopCustomers,
  getRegionStats,
  getCategoryStats
};
