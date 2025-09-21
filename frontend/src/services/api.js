import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      switch (status) {
        case 400:
          throw new Error(data.error || 'Bad Request');
        case 401:
          throw new Error('Unauthorized - Please login again');
        case 403:
          throw new Error('Forbidden - You do not have permission');
        case 404:
          throw new Error('Resource not found');
        case 500:
          throw new Error('Internal Server Error');
        default:
          throw new Error(data.error || 'An error occurred');
      }
    } else if (error.request) {
      // Network error
      throw new Error('Network error - Please check your connection');
    } else {
      // Something else happened
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

// Analytics API endpoints
export const analyticsAPI = {
  // Get dashboard summary
  getDashboardSummary: (startDate, endDate) =>
    api.get('/analytics/dashboard', {
      params: { startDate, endDate }
    }),

  // Generate new analytics report
  generateReport: (data) =>
    api.post('/analytics/reports', data),

  // Get analytics reports with pagination
  getReports: (page = 1, limit = 10) =>
    api.get('/analytics/reports', {
      params: { page, limit }
    }),

  // Get total revenue
  getTotalRevenue: (startDate, endDate) =>
    api.get('/analytics/revenue', {
      params: { startDate, endDate }
    }),

  // Get top products
  getTopProducts: (startDate, endDate, limit = 10) =>
    api.get('/analytics/products/top', {
      params: { startDate, endDate, limit }
    }),

  // Get top customers
  getTopCustomers: (startDate, endDate, limit = 10) =>
    api.get('/analytics/customers/top', {
      params: { startDate, endDate, limit }
    }),

  // Get region-wise statistics
  getRegionStats: (startDate, endDate) =>
    api.get('/analytics/regions/stats', {
      params: { startDate, endDate }
    }),

  // Get category-wise statistics
  getCategoryStats: (startDate, endDate) =>
    api.get('/analytics/categories/stats', {
      params: { startDate, endDate }
    }),
};

export default api;
