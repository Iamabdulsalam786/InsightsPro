import React, { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, Target, AlertTriangle, CheckCircle, BarChart3, PieChart, LineChart } from 'lucide-react';

interface AdvancedAnalyticsProps {
  data: any[];
  type: 'sales' | 'revenue' | 'products' | 'customers';
}

const AdvancedAnalytics: React.FC<AdvancedAnalyticsProps> = ({ data, type }) => {
  const [selectedMetric, setSelectedMetric] = useState('growth');
  const [timeframe, setTimeframe] = useState('6m');

  // Calculate advanced metrics
  const analytics = useMemo(() => {
    if (!data || data.length === 0) return null;

    const values = data.map(item => item.value || item.sales || item.revenue || 0);
    const sortedValues = [...values].sort((a, b) => a - b);
    
    // Basic statistics
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    const median = sortedValues[Math.floor(sortedValues.length / 2)];
    const min = Math.min(...values);
    const max = Math.max(...values);
    
    // Growth calculations
    const growthRate = values.length > 1 ? 
      ((values[values.length - 1] - values[0]) / values[0]) * 100 : 0;
    
    const recentGrowth = values.length > 1 ? 
      ((values[values.length - 1] - values[values.length - 2]) / values[values.length - 2]) * 100 : 0;
    
    // Trend analysis
    const trend = recentGrowth > 5 ? 'up' : recentGrowth < -5 ? 'down' : 'stable';
    
    // Forecasting (simple linear regression)
    const n = values.length;
    const x = Array.from({ length: n }, (_, i) => i);
    const sumX = x.reduce((sum, val) => sum + val, 0);
    const sumY = values.reduce((sum, val) => sum + val, 0);
    const sumXY = x.reduce((sum, val, i) => sum + val * values[i], 0);
    const sumXX = x.reduce((sum, val) => sum + val * val, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    // Predict next 3 periods
    const forecast = Array.from({ length: 3 }, (_, i) => 
      Math.max(0, slope * (n + i) + intercept)
    );
    
    // Volatility calculation
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    const volatility = Math.sqrt(variance) / mean * 100;
    
    // Performance indicators
    const performance = {
      excellent: growthRate > 20 && volatility < 15,
      good: growthRate > 10 && volatility < 25,
      average: growthRate > 0 && volatility < 35,
      poor: growthRate <= 0 || volatility >= 35
    };
    
    // Insights generation
    const insights = [];
    if (growthRate > 20) insights.push('Excellent growth rate!');
    if (volatility < 15) insights.push('Low volatility - stable performance');
    if (recentGrowth > 10) insights.push('Recent performance is strong');
    if (trend === 'up') insights.push('Positive trend detected');
    if (performance.poor) insights.push('Performance needs attention');
    
    return {
      statistics: { mean, median, min, max, volatility },
      growth: { rate: growthRate, recent: recentGrowth, trend },
      forecast,
      performance,
      insights
    };
  }, [data]);

  const metrics = [
    { id: 'growth', label: 'Growth Analysis', icon: <TrendingUp className="metric-icon" /> },
    { id: 'forecast', label: 'Forecasting', icon: <Target className="metric-icon" /> },
    { id: 'performance', label: 'Performance', icon: <BarChart3 className="metric-icon" /> },
    { id: 'insights', label: 'Insights', icon: <PieChart className="metric-icon" /> }
  ];

  const timeframes = [
    { value: '1m', label: '1 Month' },
    { value: '3m', label: '3 Months' },
    { value: '6m', label: '6 Months' },
    { value: '1y', label: '1 Year' }
  ];

  if (!analytics) {
    return (
      <div className="analytics-loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
        <p>Calculating advanced analytics...</p>
      </div>
    );
  }

  const renderGrowthAnalysis = () => (
    <div className="analytics-section">
      <div className="growth-metrics">
        <div className="metric-card">
          <div className="metric-header">
            <TrendingUp className="metric-icon" />
            <span className="metric-label">Growth Rate</span>
          </div>
          <div className="metric-value">
            <span className={`growth-value ${analytics.growth.rate > 0 ? 'positive' : 'negative'}`}>
              {analytics.growth.rate > 0 ? '+' : ''}{analytics.growth.rate.toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <TrendingDown className="metric-icon" />
            <span className="metric-label">Recent Change</span>
          </div>
          <div className="metric-value">
            <span className={`growth-value ${analytics.growth.recent > 0 ? 'positive' : 'negative'}`}>
              {analytics.growth.recent > 0 ? '+' : ''}{analytics.growth.recent.toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <BarChart3 className="metric-icon" />
            <span className="metric-label">Trend</span>
          </div>
          <div className="metric-value">
            <span className={`trend-indicator ${analytics.growth.trend}`}>
              {analytics.growth.trend === 'up' ? '↗️' : analytics.growth.trend === 'down' ? '↘️' : '→'}
              {analytics.growth.trend.charAt(0).toUpperCase() + analytics.growth.trend.slice(1)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderForecasting = () => (
    <div className="analytics-section">
      <div className="forecast-container">
        <h4 className="forecast-title">3-Month Forecast</h4>
        <div className="forecast-chart">
          {analytics.forecast.map((value, index) => (
            <div key={index} className="forecast-bar">
              <div 
                className="forecast-fill"
                style={{ height: `${(value / Math.max(...analytics.forecast)) * 100}%` }}
              />
              <span className="forecast-value">{Math.round(value).toLocaleString()}</span>
              <span className="forecast-period">Month {index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPerformance = () => (
    <div className="analytics-section">
      <div className="performance-grid">
        <div className="performance-card">
          <div className="performance-header">
            <CheckCircle className="performance-icon" />
            <span className="performance-label">Performance Rating</span>
          </div>
          <div className="performance-value">
            {analytics.performance.excellent && <span className="rating excellent">Excellent</span>}
            {analytics.performance.good && <span className="rating good">Good</span>}
            {analytics.performance.average && <span className="rating average">Average</span>}
            {analytics.performance.poor && <span className="rating poor">Needs Improvement</span>}
          </div>
        </div>

        <div className="performance-card">
          <div className="performance-header">
            <AlertTriangle className="performance-icon" />
            <span className="performance-label">Volatility</span>
          </div>
          <div className="performance-value">
            <span className={`volatility ${analytics.statistics.volatility < 20 ? 'low' : analytics.statistics.volatility < 40 ? 'medium' : 'high'}`}>
              {analytics.statistics.volatility.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInsights = () => (
    <div className="analytics-section">
      <div className="insights-container">
        <h4 className="insights-title">AI-Generated Insights</h4>
        <div className="insights-list">
          {analytics.insights.map((insight, index) => (
            <div key={index} className="insight-item">
              <CheckCircle className="insight-icon" />
              <span className="insight-text">{insight}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="advanced-analytics">
      <div className="analytics-header">
        <div className="analytics-title">
          <h3>Advanced Analytics</h3>
          <p>AI-powered insights and forecasting</p>
        </div>
        
        <div className="analytics-controls">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="timeframe-select"
          >
            {timeframes.map((tf) => (
              <option key={tf.value} value={tf.value}>{tf.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="analytics-tabs">
        {metrics.map((metric) => (
          <button
            key={metric.id}
            onClick={() => setSelectedMetric(metric.id)}
            className={`analytics-tab ${selectedMetric === metric.id ? 'active' : ''}`}
          >
            {metric.icon}
            <span>{metric.label}</span>
          </button>
        ))}
      </div>

      <div className="analytics-content">
        {selectedMetric === 'growth' && renderGrowthAnalysis()}
        {selectedMetric === 'forecast' && renderForecasting()}
        {selectedMetric === 'performance' && renderPerformance()}
        {selectedMetric === 'insights' && renderInsights()}
      </div>
    </div>
  );
};

export default AdvancedAnalytics;
