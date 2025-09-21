import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import DateRangePicker from '../components/DateRangePicker';
import Chart from '../components/Chart';
import { analyticsAPI } from '../services/api';

const AnalyticsContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.xl} 0;
`;

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`;

const AnalyticsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
`;

const ChartSection = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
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

const Analytics = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date().toISOString()
  });
  const [analyticsData, setAnalyticsData] = useState({
    revenue: null,
    topProducts: null,
    topCustomers: null,
    regionStats: null,
    categoryStats: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAnalyticsData = async (range) => {
    setLoading(true);
    setError(null);

    try {
      const [
        revenueData,
        topProductsData,
        topCustomersData,
        regionStatsData,
        categoryStatsData
      ] = await Promise.all([
        analyticsAPI.getTotalRevenue(range.startDate, range.endDate),
        analyticsAPI.getTopProducts(range.startDate, range.endDate, 20),
        analyticsAPI.getTopCustomers(range.startDate, range.endDate, 20),
        analyticsAPI.getRegionStats(range.startDate, range.endDate),
        analyticsAPI.getCategoryStats(range.startDate, range.endDate)
      ]);

      setAnalyticsData({
        revenue: revenueData.data,
        topProducts: topProductsData.data,
        topCustomers: topCustomersData.data,
        regionStats: regionStatsData.data,
        categoryStats: categoryStatsData.data
      });
    } catch (err) {
      setError(err.message);
      console.error('Error fetching analytics data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyticsData(dateRange);
  }, []);

  const handleDateChange = (range) => {
    setDateRange(range);
    fetchAnalyticsData(range);
  };

  if (loading && !analyticsData.revenue) {
    return (
      <AnalyticsContainer>
        <div className="container">
          <LoadingContainer>Loading analytics data...</LoadingContainer>
        </div>
      </AnalyticsContainer>
    );
  }

  return (
    <AnalyticsContainer>
      <div className="container">
        <SectionTitle>Detailed Analytics</SectionTitle>

        <DateRangePicker
          onDateChange={handleDateChange}
          loading={loading}
        />

        {error && <ErrorMessage>{error}</ErrorMessage>}

        {analyticsData.revenue && (
          <AnalyticsGrid>
            {/* Revenue Trend */}
            <ChartSection>
              <Chart
                title="Revenue Analysis"
                type="bar"
                data={{
                  labels: ['Total Revenue', 'Total Orders', 'Average Order Value'],
                  values: [
                    analyticsData.revenue.totalRevenue || 0,
                    analyticsData.revenue.totalOrders || 0,
                    analyticsData.revenue.avgOrderValue || 0
                  ]
                }}
                height="400px"
              />
            </ChartSection>

            {/* Top Products */}
            <ChartSection>
              <Chart
                title="Top 20 Products by Revenue"
                type="bar"
                data={{
                  labels: analyticsData.topProducts?.map(p => p.productName) || [],
                  values: analyticsData.topProducts?.map(p => p.totalRevenue) || []
                }}
                height="400px"
              />
            </ChartSection>

            {/* Top Customers */}
            <ChartSection>
              <Chart
                title="Top 20 Customers by Revenue"
                type="bar"
                data={{
                  labels: analyticsData.topCustomers?.map(c => c.customerName) || [],
                  values: analyticsData.topCustomers?.map(c => c.totalRevenue) || []
                }}
                height="400px"
              />
            </ChartSection>

            {/* Region-wise Performance */}
            <ChartSection>
              <Chart
                title="Sales Performance by Region"
                type="pie"
                data={{
                  labels: analyticsData.regionStats?.map(r => r.region) || [],
                  values: analyticsData.regionStats?.map(r => ({
                    value: r.totalRevenue,
                    name: r.region
                  })) || []
                }}
                height="400px"
              />
            </ChartSection>

            {/* Category-wise Performance */}
            <ChartSection>
              <Chart
                title="Sales Performance by Category"
                type="doughnut"
                data={{
                  labels: analyticsData.categoryStats?.map(c => c.category) || [],
                  values: analyticsData.categoryStats?.map(c => ({
                    value: c.totalRevenue,
                    name: c.category
                  })) || []
                }}
                height="400px"
              />
            </ChartSection>

            {/* Top Products Table */}
            <ChartSection>
              <Chart
                title="Top Products Quantity Analysis"
                type="bar"
                data={{
                  labels: analyticsData.topProducts?.slice(0, 10).map(p => p.productName) || [],
                  values: analyticsData.topProducts?.slice(0, 10).map(p => p.totalQuantity) || []
                }}
                height="400px"
              />
            </ChartSection>

            {/* Top Customers Table */}
            <ChartSection>
              <Chart
                title="Top Customers Order Analysis"
                type="bar"
                data={{
                  labels: analyticsData.topCustomers?.slice(0, 10).map(c => c.customerName) || [],
                  values: analyticsData.topCustomers?.slice(0, 10).map(c => c.totalOrders) || []
                }}
                height="400px"
              />
            </ChartSection>
          </AnalyticsGrid>
        )}
      </div>
    </AnalyticsContainer>
  );
};

export default Analytics;
