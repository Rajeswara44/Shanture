const Order = require('../models/Order');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const AnalyticsReport = require('../models/AnalyticsReport');
const moment = require('moment');

class AggregationService {
  // Calculate total revenue by date range
  static async calculateTotalRevenue(startDate, endDate) {
    const result = await Order.aggregate([
      {
        $match: {
          reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) },
          status: { $in: ['Delivered', 'Shipped'] }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$total' },
          totalOrders: { $sum: 1 },
          avgOrderValue: { $avg: '$total' }
        }
      }
    ]);

    return result[0] || { totalRevenue: 0, totalOrders: 0, avgOrderValue: 0 };
  }

  // Find top-selling products
  static async getTopProducts(startDate, endDate, limit = 10) {
    const products = await Order.aggregate([
      {
        $match: {
          reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) },
          status: { $in: ['Delivered', 'Shipped'] }
        }
      },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product',
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.total' }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      {
        $project: {
          productId: '$_id',
          productName: '$product.name',
          totalQuantity: 1,
          totalRevenue: 1,
          category: '$product.category'
        }
      }
    ]);

    return products.map((product, index) => ({
      ...product,
      rank: index + 1
    }));
  }

  // Identify most valuable customers
  static async getTopCustomers(startDate, endDate, limit = 10) {
    const customers = await Order.aggregate([
      {
        $match: {
          reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) },
          status: { $in: ['Delivered', 'Shipped'] }
        }
      },
      {
        $group: {
          _id: '$customer',
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$total' }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: 'customers',
          localField: '_id',
          foreignField: '_id',
          as: 'customer'
        }
      },
      { $unwind: '$customer' },
      {
        $project: {
          customerId: '$_id',
          customerName: '$customer.name',
          totalOrders: 1,
          totalRevenue: 1,
          region: '$customer.region',
          type: '$customer.type'
        }
      }
    ]);

    return customers.map((customer, index) => ({
      ...customer,
      rank: index + 1
    }));
  }

  // Generate region-wise sales statistics
  static async getRegionWiseStats(startDate, endDate) {
    const regions = await Order.aggregate([
      {
        $match: {
          reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) },
          status: { $in: ['Delivered', 'Shipped'] }
        }
      },
      {
        $lookup: {
          from: 'customers',
          localField: 'customer',
          foreignField: '_id',
          as: 'customer'
        }
      },
      { $unwind: '$customer' },
      {
        $group: {
          _id: '$customer.region',
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$total' }
        }
      },
      {
        $project: {
          region: '$_id',
          totalOrders: 1,
          totalRevenue: 1,
          _id: 0
        }
      }
    ]);

    const totalRevenue = regions.reduce((sum, region) => sum + region.totalRevenue, 0);

    return regions.map(region => ({
      ...region,
      percentage: totalRevenue > 0 ? ((region.totalRevenue / totalRevenue) * 100).toFixed(2) : 0
    }));
  }

  // Compute category-wise performance metrics
  static async getCategoryWiseStats(startDate, endDate) {
    const categories = await Order.aggregate([
      {
        $match: {
          reportDate: { $gte: new Date(startDate), $lte: new Date(endDate) },
          status: { $in: ['Delivered', 'Shipped'] }
        }
      },
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'products',
          localField: 'items.product',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      {
        $group: {
          _id: '$product.category',
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$items.total' }
        }
      },
      {
        $project: {
          category: '$_id',
          totalOrders: 1,
          totalRevenue: 1,
          _id: 0
        }
      }
    ]);

    const totalRevenue = categories.reduce((sum, category) => sum + category.totalRevenue, 0);

    return categories.map(category => ({
      ...category,
      percentage: totalRevenue > 0 ? ((category.totalRevenue / totalRevenue) * 100).toFixed(2) : 0
    }));
  }

  // Generate comprehensive analytics report
  static async generateAnalyticsReport(startDate, endDate) {
    try {
      const [
        revenueData,
        topProducts,
        topCustomers,
        regionStats,
        categoryStats
      ] = await Promise.all([
        this.calculateTotalRevenue(startDate, endDate),
        this.getTopProducts(startDate, endDate),
        this.getTopCustomers(startDate, endDate),
        this.getRegionWiseStats(startDate, endDate),
        this.getCategoryWiseStats(startDate, endDate)
      ]);

      const report = new AnalyticsReport({
        reportDate: new Date(),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        totalOrders: revenueData.totalOrders,
        totalRevenue: revenueData.totalRevenue,
        avgOrderValue: revenueData.avgOrderValue,
        topProducts,
        topCustomers,
        regionWiseStats: regionStats,
        categoryWiseStats: categoryStats
      });

      await report.save();
      return report;
    } catch (error) {
      console.error('Error generating analytics report:', error);
      throw error;
    }
  }

  // Get analytics reports with pagination
  static async getAnalyticsReports(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [reports, total] = await Promise.all([
      AnalyticsReport.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('topProducts.product', 'name category')
        .populate('topCustomers.customer', 'name region type'),
      AnalyticsReport.countDocuments()
    ]);

    return {
      reports,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalReports: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    };
  }

  // Get dashboard summary
  static async getDashboardSummary(startDate, endDate) {
    const revenueData = await this.calculateTotalRevenue(startDate, endDate);
    const topProducts = await this.getTopProducts(startDate, endDate, 5);
    const topCustomers = await this.getTopCustomers(startDate, endDate, 5);
    const regionStats = await this.getRegionWiseStats(startDate, endDate);
    const categoryStats = await this.getCategoryWiseStats(startDate, endDate);

    return {
      totalRevenue: revenueData.totalRevenue,
      totalOrders: revenueData.totalOrders,
      avgOrderValue: revenueData.avgOrderValue,
      topProducts,
      topCustomers,
      regionWiseStats: regionStats,
      categoryWiseStats: categoryStats
    };
  }
}

module.exports = AggregationService;
