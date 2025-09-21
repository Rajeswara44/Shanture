import React, { useEffect, useRef } from 'react';
import ReactECharts from 'echarts-for-react';
import styled from 'styled-components';

const ChartContainer = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.shadows.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  height: ${({ height }) => height || '400px'};
`;

const ChartTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  text-align: center;
`;

const Chart = ({
  title,
  data,
  type = 'bar',
  height = '400px',
  loading = false
}) => {
  const chartRef = useRef(null);

  const getChartOptions = () => {
    const baseOptions = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#e2e8f0',
        textStyle: {
          color: '#1e293b'
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: data?.labels || [],
        axisLabel: {
          color: '#64748b'
        },
        axisLine: {
          lineStyle: {
            color: '#e2e8f0'
          }
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          color: '#64748b',
          formatter: function(value) {
            if (value >= 1000000) {
              return (value / 1000000).toFixed(1) + 'M';
            } else if (value >= 1000) {
              return (value / 1000).toFixed(1) + 'K';
            }
            return value;
          }
        },
        axisLine: {
          lineStyle: {
            color: '#e2e8f0'
          }
        },
        splitLine: {
          lineStyle: {
            color: '#f1f5f9'
          }
        }
      }
    };

    switch (type) {
      case 'bar':
        return {
          ...baseOptions,
          series: [{
            name: title || 'Value',
            type: 'bar',
            data: data?.values || [],
            itemStyle: {
              color: '#2563eb'
            },
            emphasis: {
              itemStyle: {
                color: '#1d4ed8'
              }
            }
          }]
        };

      case 'line':
        return {
          ...baseOptions,
          series: [{
            name: title || 'Value',
            type: 'line',
            data: data?.values || [],
            smooth: true,
            lineStyle: {
              color: '#2563eb',
              width: 3
            },
            itemStyle: {
              color: '#2563eb'
            },
            areaStyle: {
              color: 'rgba(37, 99, 235, 0.1)'
            }
          }]
        };

      case 'pie':
        return {
          tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
          },
          legend: {
            orient: 'vertical',
            left: 'left',
            textStyle: {
              color: '#64748b'
            }
          },
          series: [{
            name: title || 'Data',
            type: 'pie',
            radius: '50%',
            data: data?.values?.map((item, index) => ({
              value: item.value,
              name: data.labels[index] || item.name
            })) || [],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }]
        };

      case 'doughnut':
        return {
          tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
          },
          legend: {
            orient: 'vertical',
            left: 'left',
            textStyle: {
              color: '#64748b'
            }
          },
          series: [{
            name: title || 'Data',
            type: 'pie',
            radius: ['40%', '70%'],
            data: data?.values?.map((item, index) => ({
              value: item.value,
              name: data.labels[index] || item.name
            })) || [],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }]
        };

      default:
        return baseOptions;
    }
  };

  const loadingOption = {
    text: 'Loading...',
    color: '#2563eb',
    textColor: '#64748b',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  return (
    <ChartContainer height={height}>
      {title && <ChartTitle>{title}</ChartTitle>}
      <ReactECharts
        ref={chartRef}
        option={getChartOptions()}
        style={{ height: '100%', width: '100%' }}
        showLoading={loading}
        loadingOption={loadingOption}
        theme="light"
      />
    </ChartContainer>
  );
};

export default Chart;
