import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.shadows.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: transform ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

const MetricValue = styled.div`
  font-size: ${({ theme, size }) => {
    switch (size) {
      case 'small': return theme.fontSizes.xl;
      case 'large': return theme.fontSizes.xxxl;
      default: return theme.fontSizes.xxl;
    }
  }};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme, color }) => theme.colors[color] || theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const MetricLabel = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const MetricChange = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme, positive }) =>
    positive ? theme.colors.success : theme.colors.error};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-top: ${({ theme }) => theme.spacing.xs};

  &::before {
    content: ${({ positive }) => positive ? '"↗"' : '"↘"'};
    font-size: ${({ theme }) => theme.fontSizes.base};
  }
`;

const MetricCard = ({
  title,
  value,
  change,
  changeLabel,
  size = 'medium',
  color = 'primary',
  icon
}) => {
  const isPositive = change >= 0;

  return (
    <Card>
      <MetricLabel>{title}</MetricLabel>
      <MetricValue size={size} color={color}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </MetricValue>
      {change !== undefined && (
        <MetricChange positive={isPositive}>
          {Math.abs(change)}% {changeLabel || 'from last period'}
        </MetricChange>
      )}
    </Card>
  );
};

export default MetricCard;
