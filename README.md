# Sales Analytics Dashboard

A comprehensive MERN Stack Sales Analytics Dashboard that provides real-time insights into sales data with interactive charts, date-range filtering, and detailed analytics reports.

## 🚀 Features

- **Real-time Dashboard**: Live sales metrics and analytics
- **Interactive Charts**: Multiple chart types using Apache ECharts
- **Date Range Filtering**: Flexible date range selection with quick presets
- **Analytics Reports**: Historical reports with pagination
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: WebSocket integration for live data
- **Comprehensive Analytics**:
  - Total revenue and order analysis
  - Top products and customers
  - Region-wise and category-wise performance
  - Average order value calculations

## 🛠️ Tech Stack

### Backend
- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose** ODM
- **Socket.io** for real-time updates
- **Joi** for data validation
- **Moment.js** for date handling

### Frontend
- **React 18** with hooks
- **Styled Components** for styling
- **React Router** for navigation
- **Apache ECharts** for data visualization
- **Axios** for API calls
- **React DatePicker** for date selection

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd sales-analytics-dashboard

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Configuration

```bash
# Backend environment setup
cd backend
cp .env.example .env
```

Edit `.env` file:
```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/sales_analytics_db

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### 3. Database Setup

```bash
# Seed the database with sample data
cd backend
npm run seed
```

This will create:
- 50 customers with varied regions and types
- 100 products across different categories
- 500 orders spanning 2 years
- Sample data for realistic analytics

### 4. Start the Application

```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Terminal 2: Start Frontend
cd frontend
npm start
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 📊 API Endpoints

### Analytics Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/dashboard` | Get dashboard summary |
| POST | `/api/analytics/reports` | Generate new analytics report |
| GET | `/api/analytics/reports` | Get reports with pagination |
| GET | `/api/analytics/revenue` | Get total revenue data |
| GET | `/api/analytics/products/top` | Get top products |
| GET | `/api/analytics/customers/top` | Get top customers |
| GET | `/api/analytics/regions/stats` | Get region-wise statistics |
| GET | `/api/analytics/categories/stats` | Get category-wise statistics |

### Query Parameters

- `startDate`: ISO date string (e.g., `2023-01-01T00:00:00.000Z`)
- `endDate`: ISO date string (e.g., `2023-12-31T23:59:59.999Z`)
- `limit`: Number of results (default: 10)
- `page`: Page number for pagination (default: 1)

## 🎨 Features Overview

### Dashboard
- Real-time metrics cards
- Interactive charts for various analytics
- Date range picker with quick presets
- Live data updates every 30 seconds

### Analytics Page
- Detailed charts and visualizations
- Top 20 products and customers analysis
- Region and category performance breakdown
- Comprehensive data insights

### Reports Page
- Historical analytics reports
- Pagination for large datasets
- Report generation timestamps
- Detailed metrics per report

## 🔧 Development

### Project Structure

```
sales-analytics-dashboard/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── scripts/         # Database seeding scripts
│   ├── utils/           # Utility functions
│   └── server.js        # Express server
├── frontend/
│   ├── public/          # Static assets
│   └── src/
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       ├── services/    # API services
│       ├── styles/      # Styled components
│       └── utils/       # Utility functions
```

### Available Scripts

#### Backend
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm run seed       # Seed database with sample data
```

#### Frontend
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔒 Security Features

- Input validation using Joi
- Error handling middleware
- CORS configuration
- Environment-based configuration

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in environment variables
2. Use a process manager like PM2
3. Configure MongoDB Atlas for production database

### Frontend Deployment
1. Run `npm run build`
2. Deploy the `build` folder to your hosting service
3. Configure API URL in environment variables

## 📈 Performance Optimizations

- MongoDB indexes for query performance
- Efficient aggregation pipelines
- React lazy loading and code splitting
- Optimized chart rendering
- Real-time updates with WebSocket

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file
   - Verify network connectivity

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill existing process on the port

3. **Charts Not Loading**
   - Check if ECharts is properly installed
   - Verify data format matches expected structure

4. **Real-time Updates Not Working**
   - Check if Socket.io is properly configured
   - Verify CORS settings
   - Check browser console for errors

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Apache ECharts for data visualization
- React DatePicker for date selection
- Styled Components for styling
- MongoDB for database
- Express.js for backend framework

## 📞 Support

For support, please contact the development team or create an issue in the repository.

---

**Happy Analyzing! 📊**
