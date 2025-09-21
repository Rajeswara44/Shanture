import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { analyticsAPI } from '../services/api';

const ReportsContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.xl} 0;
`;

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`;

const ReportsTable = styled.table`
  width: 100%;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const TableHeader = styled.thead`
  background: ${({ theme }) => theme.colors.primary}10;

  th {
    padding: ${({ theme }) => theme.spacing.md};
    text-align: left;
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    color: ${({ theme }) => theme.colors.text};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const TableBody = styled.tbody`
  tr {
    &:hover {
      background: ${({ theme }) => theme.colors.hover};
    }

    &:nth-child(even) {
      background: ${({ theme }) => theme.colors.background};
    }
  }

  td {
    padding: ${({ theme }) => theme.spacing.md};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderLight};
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.xl};
`;

const PageButton = styled.button`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  background: ${({ theme, active }) =>
    active ? theme.colors.primary : theme.colors.surface};
  color: ${({ theme, active }) =>
    active ? 'white' : theme.colors.textSecondary};
  border: 1px solid ${({ theme, active }) =>
    active ? theme.colors.primary : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme, active }) =>
      active ? theme.colors.primaryDark : theme.colors.hover};
    border-color: ${({ theme, active }) =>
      active ? theme.colors.primaryDark : theme.colors.primary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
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

const NoData = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalReports: 0
  });

  const fetchReports = async (page = 1) => {
    setLoading(true);
    setError(null);

    try {
      const response = await analyticsAPI.getReports(page, 10);
      setReports(response.data.reports);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching reports:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading && reports.length === 0) {
    return (
      <ReportsContainer>
        <div className="container">
          <LoadingContainer>Loading reports...</LoadingContainer>
        </div>
      </ReportsContainer>
    );
  }

  return (
    <ReportsContainer>
      <div className="container">
        <SectionTitle>Analytics Reports History</SectionTitle>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        {reports.length === 0 ? (
          <NoData>No reports found. Generate your first analytics report!</NoData>
        ) : (
          <>
            <ReportsTable>
              <TableHeader>
                <tr>
                  <th>Report Date</th>
                  <th>Date Range</th>
                  <th>Total Orders</th>
                  <th>Total Revenue</th>
                  <th>Avg Order Value</th>
                  <th>Top Products</th>
                  <th>Top Customers</th>
                </tr>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
                  <tr key={report._id}>
                    <td>{formatDate(report.createdAt)}</td>
                    <td>
                      {formatDate(report.startDate)} - {formatDate(report.endDate)}
                    </td>
                    <td>{report.totalOrders.toLocaleString()}</td>
                    <td>{formatCurrency(report.totalRevenue)}</td>
                    <td>{formatCurrency(report.avgOrderValue)}</td>
                    <td>{report.topProducts?.length || 0} products</td>
                    <td>{report.topCustomers?.length || 0} customers</td>
                  </tr>
                ))}
              </TableBody>
            </ReportsTable>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <Pagination>
                <PageButton
                  onClick={() => fetchReports(pagination.currentPage - 1)}
                  disabled={!pagination.hasPrev}
                >
                  Previous
                </PageButton>

                <span>
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>

                <PageButton
                  onClick={() => fetchReports(pagination.currentPage + 1)}
                  disabled={!pagination.hasNext}
                >
                  Next
                </PageButton>
              </Pagination>
            )}
          </>
        )}
      </div>
    </ReportsContainer>
  );
};

export default Reports;
