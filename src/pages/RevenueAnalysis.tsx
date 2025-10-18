import React, { useState, useMemo, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, BarChart3, PieChart as PieChartIcon, LineChart, Target, Calendar, Filter, Download, RefreshCw, ArrowUp, ArrowDown, Users, ShoppingCart, Percent, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, AreaChart, Area, ComposedChart, Scatter, ScatterChart, RadialBarChart, RadialBar, Pie } from 'recharts';

const RevenueAnalysis: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  const [isLoading, setIsLoading] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'exporting' | 'success' | 'error'>('idle');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Comprehensive revenue data
  const revenueData = [
    { month: 'Jan', revenue: 11500, profit: 2300, expenses: 9200, margin: 20.0, growth: 0 },
    { month: 'Feb', revenue: 14200, profit: 3100, expenses: 11100, margin: 21.8, growth: 23.5 },
    { month: 'Mar', revenue: 17100, profit: 3800, expenses: 13300, margin: 22.2, growth: 20.4 },
    { month: 'Apr', revenue: 20900, profit: 4500, expenses: 16400, margin: 21.5, growth: 22.2 },
    { month: 'May', revenue: 23800, profit: 5200, expenses: 18600, margin: 21.8, growth: 13.9 },
    { month: 'Jun', revenue: 26600, profit: 5800, expenses: 20800, margin: 21.8, growth: 11.8 }
  ];

  const revenueSources = [
    { name: 'Product Sales', value: 45, revenue: 12000, color: '#6366f1' },
    { name: 'Services', value: 25, revenue: 6500, color: '#8b5cf6' },
    { name: 'Subscriptions', value: 20, revenue: 5200, color: '#06b6d4' },
    { name: 'Consulting', value: 10, revenue: 2900, color: '#10b981' }
  ];

  const monthlyBreakdown = [
    { month: 'Jan', recurring: 8500, oneTime: 3000, total: 11500 },
    { month: 'Feb', recurring: 10200, oneTime: 4000, total: 14200 },
    { month: 'Mar', recurring: 12300, oneTime: 4800, total: 17100 },
    { month: 'Apr', recurring: 15000, oneTime: 5900, total: 20900 },
    { month: 'May', recurring: 17100, oneTime: 6700, total: 23800 },
    { month: 'Jun', recurring: 19200, oneTime: 7400, total: 26600 }
  ];

  const customerSegments = [
    { segment: 'Enterprise', revenue: 15000, customers: 12, avgRevenue: 1250, growth: 15.2 },
    { segment: 'SMB', revenue: 8500, customers: 45, avgRevenue: 189, growth: 8.7 },
    { segment: 'Startup', revenue: 3100, customers: 28, avgRevenue: 111, growth: 22.1 }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="tab-icon" /> },
    { id: 'sources', label: 'Revenue Sources', icon: <PieChartIcon className="tab-icon" /> },
    { id: 'segments', label: 'Customer Segments', icon: <Users className="tab-icon" /> },
    { id: 'forecast', label: 'Forecasting', icon: <TrendingUp className="tab-icon" /> }
  ];

  const dateRanges = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' }
  ];

  const metrics = [
    { value: 'revenue', label: 'Revenue' },
    { value: 'profit', label: 'Profit' },
    { value: 'margin', label: 'Margin' },
    { value: 'growth', label: 'Growth' }
  ];

  // Computed metrics
  const totalRevenue = useMemo(() => revenueData.reduce((sum, item) => sum + item.revenue, 0), [revenueData]);
  const totalProfit = useMemo(() => revenueData.reduce((sum, item) => sum + item.profit, 0), [revenueData]);
  const avgMargin = useMemo(() => revenueData.reduce((sum, item) => sum + item.margin, 0) / revenueData.length, [revenueData]);
  const revenueGrowth = useMemo(() => {
    const current = revenueData[revenueData.length - 1].revenue;
    const previous = revenueData[revenueData.length - 2].revenue;
    return ((current - previous) / previous * 100).toFixed(1);
  }, [revenueData]);

  const profitGrowth = useMemo(() => {
    const current = revenueData[revenueData.length - 1].profit;
    const previous = revenueData[revenueData.length - 2].profit;
    return ((current - previous) / previous * 100).toFixed(1);
  }, [revenueData]);

  const marginGrowth = useMemo(() => {
    const current = revenueData[revenueData.length - 1].margin;
    const previous = revenueData[revenueData.length - 2].margin;
    return ((current - previous) / previous * 100).toFixed(1);
  }, [revenueData]);

  // Functional handlers
  const handleDateRangeChange = (newRange: string) => {
    setIsLoading(true);
    setDateRange(newRange);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setRefreshKey(prev => prev + 1);
    }, 1000);
  };

  const handleDateRangeClick = () => {
    setShowDatePicker(!showDatePicker);
  };

  const handleDateRangeSelect = (range: string) => {
    setShowDatePicker(false);
    handleDateRangeChange(range);
  };

  const handleExport = async (type: 'pdf' | 'csv' | 'excel') => {
    setExportStatus('exporting');
    
    try {
      if (type === 'pdf') {
        // Generate PDF content
        const pdfContent = generatePDFContent();
        downloadPDF(pdfContent, 'revenue-analysis-report.pdf');
      } else if (type === 'csv') {
        // Generate CSV content
        const csvContent = generateCSVContent();
        downloadCSV(csvContent, 'revenue-analysis-data.csv');
      } else if (type === 'excel') {
        // Generate Excel content (simplified)
        const excelContent = generateExcelContent();
        downloadExcel(excelContent, 'revenue-analysis-data.xlsx');
      }
      
      setExportStatus('success');
      setTimeout(() => setExportStatus('idle'), 2000);
    } catch (error) {
      setExportStatus('error');
      setTimeout(() => setExportStatus('idle'), 2000);
    }
  };

  const generatePDFContent = () => {
    return `
      Revenue Analysis Report
      Generated: ${new Date().toLocaleDateString()}
      
      Total Revenue: $${totalRevenue.toLocaleString()}
      Total Profit: $${totalProfit.toLocaleString()}
      Average Margin: ${avgMargin.toFixed(1)}%
      Revenue Growth: ${revenueGrowth}%
      
      Revenue Sources:
      ${revenueSources.map(source => `- ${source.name}: ${source.value}% ($${source.revenue.toLocaleString()})`).join('\n')}
      
      Customer Segments:
      ${customerSegments.map(segment => `- ${segment.segment}: $${segment.revenue.toLocaleString()} (${segment.customers} customers)`).join('\n')}
    `;
  };

  const generateCSVContent = () => {
    const headers = ['Month', 'Revenue', 'Profit', 'Expenses', 'Margin', 'Growth'];
    const rows = revenueData.map(item => [
      item.month,
      item.revenue,
      item.profit,
      item.expenses,
      item.margin,
      item.growth
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  const generateExcelContent = () => {
    // Simplified Excel content (in real app, you'd use a library like xlsx)
    return generateCSVContent();
  };

  const downloadPDF = (content: string, filename: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadCSV = (content: string, filename: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/csv' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadExcel = (content: string, filename: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setRefreshKey(prev => prev + 1);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const handleSourceToggle = (source: string) => {
    setSelectedSources(prev => 
      prev.includes(source) 
        ? prev.filter(s => s !== source)
        : [...prev, source]
    );
  };

  const handleSegmentToggle = (segment: string) => {
    setSelectedSegments(prev => 
      prev.includes(segment) 
        ? prev.filter(s => s !== segment)
        : [...prev, segment]
    );
  };

  // Filter data based on selections
  const filteredRevenueData = useMemo(() => {
    return revenueData.filter(item => {
      // Add filtering logic based on date range and selections
      return true; // For now, return all data
    });
  }, [dateRange, selectedSources, selectedSegments, revenueData]);

  const filteredRevenueSources = useMemo(() => {
    return selectedSources.length === 0 
      ? revenueSources 
      : revenueSources.filter(source => selectedSources.includes(source.name));
  }, [selectedSources, revenueSources]);

  const filteredCustomerSegments = useMemo(() => {
    return selectedSegments.length === 0 
      ? customerSegments 
      : customerSegments.filter(segment => selectedSegments.includes(segment.segment));
  }, [selectedSegments, customerSegments]);

  const renderOverview = () => (
    <div className="revenue-overview">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <DollarSign className="metric-icon" />
            <span className="metric-label">Total Revenue</span>
          </div>
          <div className="metric-value">${totalRevenue.toLocaleString()}</div>
          <div className={`metric-change ${parseFloat(revenueGrowth) > 0 ? 'positive' : 'negative'}`}>
            {parseFloat(revenueGrowth) > 0 ? <ArrowUp className="change-icon" /> : <ArrowDown className="change-icon" />}
            {Math.abs(parseFloat(revenueGrowth))}% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <TrendingUp className="metric-icon" />
            <span className="metric-label">Total Profit</span>
          </div>
          <div className="metric-value">${totalProfit.toLocaleString()}</div>
          <div className={`metric-change ${parseFloat(profitGrowth) > 0 ? 'positive' : 'negative'}`}>
            {parseFloat(profitGrowth) > 0 ? <ArrowUp className="change-icon" /> : <ArrowDown className="change-icon" />}
            {Math.abs(parseFloat(profitGrowth))}% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Percent className="metric-icon" />
            <span className="metric-label">Average Margin</span>
          </div>
          <div className="metric-value">{avgMargin.toFixed(1)}%</div>
          <div className={`metric-change ${parseFloat(marginGrowth) > 0 ? 'positive' : 'negative'}`}>
            {parseFloat(marginGrowth) > 0 ? <ArrowUp className="change-icon" /> : <ArrowDown className="change-icon" />}
            {Math.abs(parseFloat(marginGrowth))}% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Target className="metric-icon" />
            <span className="metric-label">Revenue Growth</span>
          </div>
          <div className="metric-value">{revenueGrowth}%</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            Month over month
          </div>
        </div>
      </div>

      <div className="chart-section">
        <div className="chart-header">
          <h3>Revenue vs Profit Trend</h3>
          <div className="chart-actions">
            <select 
              value={selectedMetric} 
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="metric-select"
            >
              {metrics.map(metric => (
                <option key={metric.value} value={metric.value}>{metric.label}</option>
              ))}
            </select>
            <button 
              className="chart-action-btn"
              onClick={() => handleExport('pdf')}
              disabled={exportStatus === 'exporting'}
            >
              {exportStatus === 'exporting' ? (
                <Loader2 className="action-icon animate-spin" />
              ) : exportStatus === 'success' ? (
                <CheckCircle className="action-icon" />
              ) : (
                <Download className="action-icon" />
              )}
              {exportStatus === 'exporting' ? 'Exporting...' : exportStatus === 'success' ? 'Exported!' : 'Export'}
            </button>
          </div>
        </div>
        <div className="chart-content">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
              <YAxis stroke="rgba(255,255,255,0.7)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
                formatter={(value, name) => [`$${value.toLocaleString()}`, name]}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#6366f1" 
                fill="url(#revenueGradient)" 
                strokeWidth={3}
              />
              <Line 
                type="monotone" 
                dataKey="profit" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-section">
        <div className="chart-header">
          <h3>Revenue Breakdown by Type</h3>
          <div className="chart-actions">
            <button className="chart-action-btn">
              <Filter className="action-icon" />
              Filter
            </button>
            <button className="chart-action-btn">
              <Download className="action-icon" />
              Export
            </button>
          </div>
        </div>
        <div className="chart-content">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
              <YAxis stroke="rgba(255,255,255,0.7)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
              />
              <Bar dataKey="recurring" stackId="a" fill="#6366f1" radius={[0, 0, 4, 4]} />
              <Bar dataKey="oneTime" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderSources = () => (
    <div className="revenue-sources">
      <div className="sources-header">
        <h3>Revenue Sources Analysis</h3>
        <div className="sources-controls">
          <select 
            value={dateRange} 
            onChange={(e) => handleDateRangeChange(e.target.value)}
            className="date-select"
            disabled={isLoading}
          >
            {dateRanges.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
          <button 
            className="action-btn secondary"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <Filter className="btn-icon" />
            Filters
          </button>
          <button 
            className="action-btn primary"
            onClick={() => handleExport('csv')}
            disabled={exportStatus === 'exporting'}
          >
            {exportStatus === 'exporting' ? (
              <Loader2 className="btn-icon animate-spin" />
            ) : (
              <Download className="btn-icon" />
            )}
            Export
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {filterOpen && (
        <div className="filter-panel">
          <div className="filter-section">
            <h4>Revenue Sources</h4>
            <div className="filter-options">
              {revenueSources.map(source => (
                <label key={source.name} className="filter-option">
                  <input
                    type="checkbox"
                    checked={selectedSources.includes(source.name)}
                    onChange={() => handleSourceToggle(source.name)}
                  />
                  <span>{source.name}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="filter-actions">
            <button 
              className="filter-btn secondary"
              onClick={() => {
                setSelectedSources([]);
                setSelectedSegments([]);
              }}
            >
              Clear All
            </button>
            <button 
              className="filter-btn primary"
              onClick={() => setFilterOpen(false)}
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

      <div className="sources-content">
        <div className="sources-chart">
          <div className="chart-header">
            <h4>Revenue Distribution</h4>
            <span className="chart-subtitle">Percentage breakdown by source</span>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={revenueSources}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value, name, props) => [
                    `$${props.payload.revenue.toLocaleString()}`, 
                    name
                  ]}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="sources-list">
          <div className="sources-header">
            <h4>Revenue Sources Details</h4>
          </div>
          <div className="sources-items">
            {revenueSources.map((source, index) => (
              <div key={index} className="source-item">
                <div className="source-info">
                  <div className="source-name">{source.name}</div>
                  <div className="source-percentage">{source.value}%</div>
                </div>
                <div className="source-revenue">${source.revenue.toLocaleString()}</div>
                <div className="source-bar">
                  <div 
                    className="source-bar-fill" 
                    style={{ 
                      width: `${source.value}%`, 
                      backgroundColor: source.color 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSegments = () => (
    <div className="customer-segments">
      <div className="segments-header">
        <h3>Customer Segment Analysis</h3>
        <div className="segments-actions">
          <button 
            className="action-btn secondary"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <Filter className="btn-icon" />
            Filter
          </button>
          <button 
            className="action-btn primary"
            onClick={() => handleExport('excel')}
            disabled={exportStatus === 'exporting'}
          >
            {exportStatus === 'exporting' ? (
              <Loader2 className="btn-icon animate-spin" />
            ) : (
              <Download className="btn-icon" />
            )}
            Export
          </button>
          <button 
            className="action-btn secondary"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="btn-icon animate-spin" />
            ) : (
              <RefreshCw className="btn-icon" />
            )}
            Refresh
          </button>
        </div>
      </div>

      <div className="segments-grid">
        {customerSegments.map((segment, index) => (
          <div key={index} className="segment-card">
            <div className="segment-header">
              <h4>{segment.segment}</h4>
              <span className={`segment-growth ${segment.growth > 0 ? 'positive' : 'negative'}`}>
                {segment.growth > 0 ? '+' : ''}{segment.growth}%
              </span>
            </div>
            <div className="segment-metrics">
              <div className="segment-metric">
                <span className="metric-label">Revenue</span>
                <span className="metric-value">${segment.revenue.toLocaleString()}</span>
              </div>
              <div className="segment-metric">
                <span className="metric-label">Customers</span>
                <span className="metric-value">{segment.customers}</span>
              </div>
              <div className="segment-metric">
                <span className="metric-label">Avg Revenue</span>
                <span className="metric-value">${segment.avgRevenue.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="segments-chart">
        <div className="chart-header">
          <h4>Revenue by Customer Segment</h4>
          <span className="chart-subtitle">Monthly revenue distribution</span>
        </div>
        <div className="chart-content">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={customerSegments}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="segment" stroke="rgba(255,255,255,0.7)" />
              <YAxis stroke="rgba(255,255,255,0.7)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
                formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
              />
              <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderForecast = () => (
    <div className="revenue-forecast">
      <div className="forecast-header">
        <h3>Revenue Forecasting</h3>
        <div className="forecast-controls">
          <button className="action-btn secondary">
            <Calendar className="btn-icon" />
            Time Range
          </button>
          <button className="action-btn primary">
            <Download className="btn-icon" />
            Export Forecast
          </button>
        </div>
      </div>

      <div className="forecast-content">
        <div className="forecast-metrics">
          <div className="forecast-card">
            <div className="forecast-header">
              <h4>Next Month Forecast</h4>
              <span className="forecast-confidence">85% Confidence</span>
            </div>
            <div className="forecast-value">$28,500</div>
            <div className="forecast-change positive">+7.1% vs current</div>
          </div>

          <div className="forecast-card">
            <div className="forecast-header">
              <h4>Quarter Forecast</h4>
              <span className="forecast-confidence">78% Confidence</span>
            </div>
            <div className="forecast-value">$89,200</div>
            <div className="forecast-change positive">+12.3% vs last quarter</div>
          </div>

          <div className="forecast-card">
            <div className="forecast-header">
              <h4>Annual Forecast</h4>
              <span className="forecast-confidence">72% Confidence</span>
            </div>
            <div className="forecast-value">$342,800</div>
            <div className="forecast-change positive">+18.7% vs last year</div>
          </div>
        </div>

        <div className="forecast-chart">
          <div className="chart-header">
            <h4>Revenue Forecast Trend</h4>
            <span className="chart-subtitle">Historical data with projected growth</span>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                <YAxis stroke="rgba(255,255,255,0.7)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#6366f1', strokeWidth: 2 }}
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="revenue-analysis-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-title">
          <DollarSign className="title-icon" />
          <div>
            <h1>Revenue Analysis</h1>
            <p>Analyze revenue streams, profitability, and growth patterns</p>
          </div>
        </div>
        
        <div className="page-actions">
          <button 
            className="action-btn secondary"
            onClick={handleDateRangeClick}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="btn-icon animate-spin" />
            ) : (
              <Calendar className="btn-icon" />
            )}
            Date Range
          </button>
          <button 
            className="action-btn secondary"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <Filter className="btn-icon" />
            Filters
          </button>
          <button 
            className="action-btn primary"
            onClick={() => handleExport('pdf')}
            disabled={exportStatus === 'exporting'}
          >
            {exportStatus === 'exporting' ? (
              <Loader2 className="btn-icon animate-spin" />
            ) : exportStatus === 'success' ? (
              <CheckCircle className="btn-icon" />
            ) : (
              <Download className="btn-icon" />
            )}
            {exportStatus === 'exporting' ? 'Exporting...' : exportStatus === 'success' ? 'Exported!' : 'Export Report'}
          </button>
          <button 
            className="action-btn secondary"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="btn-icon animate-spin" />
            ) : (
              <RefreshCw className="btn-icon" />
            )}
            Refresh
          </button>
        </div>
      </div>

      {/* Date Range Picker */}
      {showDatePicker && (
        <div className="date-picker-dropdown">
          <div className="date-picker-header">
            <h4>Select Date Range</h4>
            <button 
              className="close-btn"
              onClick={() => setShowDatePicker(false)}
            >
              ×
            </button>
          </div>
          <div className="date-picker-options">
            {dateRanges.map(range => (
              <button
                key={range.value}
                className={`date-option ${dateRange === range.value ? 'active' : ''}`}
                onClick={() => handleDateRangeSelect(range.value)}
              >
                {range.label}
              </button>
            ))}
            <button
              className="date-option custom"
              onClick={() => {
                const startDate = prompt('Enter start date (YYYY-MM-DD):', '2024-01-01');
                const endDate = prompt('Enter end date (YYYY-MM-DD):', '2024-06-30');
                if (startDate && endDate) {
                  handleDateRangeSelect('custom');
                }
              }}
            >
              Custom Range
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="page-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`page-tab ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="page-content">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'sources' && renderSources()}
        {activeTab === 'segments' && renderSegments()}
        {activeTab === 'forecast' && renderForecast()}
      </div>
    </div>
  );
};

export default RevenueAnalysis;
