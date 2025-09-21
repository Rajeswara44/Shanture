const mongoose = require('mongoose');

const analyticsReportSchema = new mongoose.Schema({
  reportDate: {
    type: Date,
    required: [true, 'Report date is required']
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  totalOrders: {
    type: Number,
    required: [true, 'Total orders is required'],
    default: 0
  },
  totalRevenue: {
    type: Number,
    required: [true, 'Total revenue is required'],
    default: 0
  },
  avgOrderValue: {
    type: Number,
    required: [true, 'Average order value is required'],
    default: 0
  },
  topProducts: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    productName: String,
    totalQuantity: Number,
    totalRevenue: Number,
    rank: Number
  }],
  topCustomers: [{
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer'
    },
    customerName: String,
    totalOrders: Number,
    totalRevenue: Number,
    rank: Number
  }],
  regionWiseStats: [{
    region: String,
    totalOrders: Number,
    totalRevenue: Number,
    percentage: Number
  }],
  categoryWiseStats: [{
    category: String,
    totalOrders: Number,
    totalRevenue: Number,
    percentage: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for better query performance
analyticsReportSchema.index({ reportDate: -1 });
analyticsReportSchema.index({ startDate: -1, endDate: -1 });

module.exports = mongoose.model('AnalyticsReport', analyticsReportSchema);
