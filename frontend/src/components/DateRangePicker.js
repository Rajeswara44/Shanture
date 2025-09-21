import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styled from 'styled-components';

const DateRangeContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

const DatePickerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};

  label {
    font-size: ${({ theme }) => theme.fontSizes.sm};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .react-datepicker-wrapper {
    width: 100%;
  }

  .react-datepicker__input-container input {
    width: 100%;
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.md};
    font-size: ${({ theme }) => theme.fontSizes.base};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
    transition: border-color ${({ theme }) => theme.transitions.fast};

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.primary};
      box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}20;
    }
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  align-items: center;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const Button = styled.button`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  background: ${({ theme, variant, active }) => {
    if (variant === 'primary') return theme.colors.primary;
    if (active) return theme.colors.primary;
    return theme.colors.surface;
  }};
  color: ${({ theme, variant, active }) => {
    if (variant === 'primary') return 'white';
    if (active) return theme.colors.primary;
    return theme.colors.textSecondary;
  }};
  border: 1px solid ${({ theme, variant, active }) => {
    if (variant === 'primary') return theme.colors.primary;
    if (active) return theme.colors.primary;
    return theme.colors.border;
  }};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme, variant }) => {
      if (variant === 'primary') return theme.colors.primaryDark;
      return theme.colors.hover;
    }};
    border-color: ${({ theme, variant }) => {
      if (variant === 'primary') return theme.colors.primaryDark;
      return theme.colors.primary;
    }};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const DateRangePicker = ({ onDateChange, loading }) => {
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() - 1);
    return date;
  });

  const [endDate, setEndDate] = useState(new Date());

  const handleApply = () => {
    onDateChange({
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString()
    });
  };

  const setQuickRange = (days) => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - days);

    setStartDate(start);
    setEndDate(end);

    onDateChange({
      startDate: start.toISOString(),
      endDate: end.toISOString()
    });
  };

  return (
    <div>
      <DateRangeContainer>
        <DatePickerWrapper>
          <label>Start Date</label>
          <DatePicker
            selected={startDate}
            onChange={setStartDate}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            maxDate={endDate}
            dateFormat="yyyy-MM-dd"
            placeholderText="Select start date"
          />
        </DatePickerWrapper>

        <DatePickerWrapper>
          <label>End Date</label>
          <DatePicker
            selected={endDate}
            onChange={setEndDate}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate}
            maxDate={new Date()}
            dateFormat="yyyy-MM-dd"
            placeholderText="Select end date"
          />
        </DatePickerWrapper>

        <ButtonGroup>
          <Button
            onClick={() => setQuickRange(7)}
            variant="secondary"
          >
            Last 7 days
          </Button>
          <Button
            onClick={() => setQuickRange(30)}
            variant="secondary"
          >
            Last 30 days
          </Button>
          <Button
            onClick={() => setQuickRange(90)}
            variant="secondary"
          >
            Last 90 days
          </Button>
          <Button
            onClick={handleApply}
            variant="primary"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Apply'}
          </Button>
        </ButtonGroup>
      </DateRangeContainer>
    </div>
  );
};

export default DateRangePicker;
