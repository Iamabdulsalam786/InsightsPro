import React, { memo } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface MemoizedChartProps {
  type: string;
  data: any[];
  categoryData?: any[];
  chartType: string;
  height: number;
}

const MemoizedChart: React.FC<MemoizedChartProps> = memo(({ 
  type, 
  data, 
  categoryData, 
  chartType, 
  height 
}) => {
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444'];

  const renderChart = () => {
    switch (chartType) {
      case 'area':
        return (
          <AreaChart data={data} height={height}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis 
              dataKey="month" 
              stroke="rgba(255, 255, 255, 0.6)"
              fontSize={12}
            />
            <YAxis 
              stroke="rgba(255, 255, 255, 0.6)"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 15, 35, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: '#ffffff'
              }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#6366f1"
              fillOpacity={1}
              fill="url(#colorSales)"
              strokeWidth={3}
            />
          </AreaChart>
        );
      
      case 'bar':
        return (
          <BarChart data={data} height={height}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis 
              dataKey="month" 
              stroke="rgba(255, 255, 255, 0.6)"
              fontSize={12}
            />
            <YAxis 
              stroke="rgba(255, 255, 255, 0.6)"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 15, 35, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: '#ffffff'
              }}
            />
            <Bar 
              dataKey="revenue" 
              fill="url(#colorRevenue)"
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.4}/>
              </linearGradient>
            </defs>
          </BarChart>
        );
      
      case 'horizontal':
        return (
          <BarChart 
            data={data} 
            layout="horizontal" 
            height={height}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis 
              type="number"
              stroke="rgba(255, 255, 255, 0.6)"
              fontSize={12}
            />
            <YAxis 
              type="category" 
              dataKey="name"
              stroke="rgba(255, 255, 255, 0.6)"
              fontSize={12}
              width={100}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 15, 35, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: '#ffffff'
              }}
            />
            <Bar 
              dataKey="sales" 
              fill="url(#colorProducts)"
              radius={[0, 4, 4, 0]}
            />
            <defs>
              <linearGradient id="colorProducts" x1="0" y1="0" x2="1" y2="0">
                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ec4899" stopOpacity={0.4}/>
              </linearGradient>
            </defs>
          </BarChart>
        );
      
      default:
        return (
          <div className="chart-placeholder">
            <div className="placeholder-content">
              <div className="placeholder-icon">📊</div>
              <h3 className="placeholder-title">Chart Loading...</h3>
              <p className="placeholder-subtitle">Preparing your data visualization</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height={height}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
});

MemoizedChart.displayName = 'MemoizedChart';

export default MemoizedChart;