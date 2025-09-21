import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import DateRangePicker from '../components/DateRangePicker';
import MetricCard from '../components/MetricCard';
import Chart from '../components/Chart';
import { analyticsAPI } from '../services/api';
import io from 'socket.io-client';

const DashboardContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.xl} 0;
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
`;

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ErrorMessage = styled.div`
  background: ${({ theme }) => theme.colors.error}20;
  color: ${({ theme }) => theme.colors.error};
  padding: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin: ${({ theme }) => theme.spacing.lg} 0;
  text-align: center;
`;

const Dashboard = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date().toISOString()
  });
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [realTimeData, setRealTimeData] = useState(null);

  // Initialize Socket.io for real-time updates
  useEffect(() => {
    const socket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000');

    socket.on('connect', () => {
      console.log('Connected to server for real-time updates');
    });

    socket.on('live-data-update', (data) => {
      setRealTimeData(data);
    });

    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    // Request live data updates every 30 seconds
    const interval = setInterval(() => {
      socket.emit('request-live-data', dateRange);
    }, 30000);

    return () => {
      socket.disconnect();
      clearInterval(interval);
    };
  }, [dateRange]);

  // Fetch dashboard data
  const fetchDashboardData = async (range) => {
    setLoading(true);
    setError(null);

    try {
      const data = await analyticsAPI.getDashboardSummary(
        range.startDate,
        range.endDate
      );
      setDashboardData(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchDashboardData(dateRange);
  }, []);

  // Update data when date range changes
  const handleDateChange = (range) => {
    setDateRange(range);
    fetchDashboardData(range);
  };

  const currentData = realTimeData || dashboardData;

  if (loading && !currentData) {
    return (
      <DashboardContainer>
        <LoadingContainer>Loading dashboard data...</LoadingContainer>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <div className="container">
        <SectionTitle>Sales Analytics Dashboard</SectionTitle>

        <DateRangePicker
          onDateChange={handleDateChange}
          loading={loading}
        />

        {error && <ErrorMessage>{error}</ErrorMessage>}

        {currentData && (
          <>
            {/* Key Metrics */}
            <MetricsGrid>
              <MetricCard
                title="Total Revenue"
                value={`$${currentData.totalRevenue?.toLocaleString() || 0}`}
                size="large"
                color="success"
              />
              <MetricCard
                title="Total Orders"
                value={currentData.totalOrders || 0}
                size="large"
                color="primary"
              />
              <MetricCard
                title="Average Order Value"
                value={`$${currentData.avgOrderValue?.toFixed(2) || 0}`}
                size="large"
                color="warning"
              />
              <MetricCard
                title="Top Products"
                value={currentData.topProducts?.length || 0}
                size="large"
                color="secondary"
              />
            </MetricsGrid>

            {/* Charts Section */}
            <SectionTitle>Analytics Charts</SectionTitle>
            <ChartsGrid>
              {/* Revenue Chart */}
              <Chart
                title="Revenue Overview"
                type="bar"
                data={{
                  labels: ['Total Revenue'],
                  values: [currentData.totalRevenue || 0]
                }}
                height="300px"
              />

              {/* Top Products Chart */}
              <Chart
                title="Top Products by Revenue"
                type="bar"
                data={{
                  labels: currentData.topProducts?.map(p => p.productName) || [],
                  values: currentData.topProducts?.map(p => p.totalRevenue) || []
                }}
                height="300px"
              />

              {/* Top Customers Chart */}
              <Chart
                title="Top Customers by Revenue"
                type="bar"
                data={{
                  labels: currentData.topCustomers?.map(c => c.customerName) || [],
                  values: currentData.topCustomers?.map(c => c.totalRevenue) || []
                }}
                height="300px"
              />

              {/* Region-wise Sales */}
              <Chart
                title="Sales by Region"
                type="pie"
                data={{
                  labels: currentData.regionWiseStats?.map(r => r.region) || [],
                  values: currentData.regionWiseStats?.map(r => ({
                    value: r.totalRevenue,
                    name: r.region
                  })) || []
                }}
                height="300px"
              />

              {/* Category-wise Sales */}
              <Chart
                title="Sales by Category"
                type="doughnut"
                data={{
                  labels: currentData.categoryWiseStats?.map(c => c.category) || [],
                  values: currentData.categoryWiseStats?.map(c => ({
                    value: c.totalRevenue,
                    name: c.category
                  })) || []
                }}
                height="300px"
              />
            </ChartsGrid>
          </>
        )}
      </div>
    </DashboardContainer>
  );
};

export default Dashboard;
