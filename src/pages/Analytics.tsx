import React, { useState, useMemo, useEffect } from 'react';
import { BarChart3, TrendingUp, TrendingDown, PieChart as PieChartIcon, LineChart, Target, Calendar, Filter, Download, RefreshCw, ArrowUp, ArrowDown, Users, ShoppingCart, Percent, Star, Eye, Edit, Trash2, Plus, Search, Loader2, CheckCircle, AlertCircle, Activity, Zap, Brain, Target as TargetIcon, DollarSign } from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, AreaChart, Area, ComposedChart, Scatter, ScatterChart, RadialBarChart, RadialBar, Pie } from 'recharts';

const Analytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('30d');
  const [isLoading, setIsLoading] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'exporting' | 'success' | 'error'>('idle');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  // Comprehensive analytics data
  const analyticsData = [
    { 
      metric: 'Page Views', 
      value: 125000, 
      change: 12.5, 
      trend: 'up',
      icon: <Eye className="metric-icon" />,
      color: '#6366f1'
    },
    { 
      metric: 'Unique Visitors', 
      value: 45000, 
      change: 8.3, 
      trend: 'up',
      icon: <Users className="metric-icon" />,
      color: '#8b5cf6'
    },
    { 
      metric: 'Conversion Rate', 
      value: 3.2, 
      change: -2.1, 
      trend: 'down',
      icon: <Target className="metric-icon" />,
      color: '#06b6d4'
    },
    { 
      metric: 'Bounce Rate', 
      value: 45.8, 
      change: -5.2, 
      trend: 'down',
      icon: <Activity className="metric-icon" />,
      color: '#10b981'
    },
    { 
      metric: 'Avg Session', 
      value: 4.2, 
      change: 15.7, 
      trend: 'up',
      icon: <Zap className="metric-icon" />,
      color: '#f59e0b'
    },
    { 
      metric: 'Revenue', 
      value: 125000, 
      change: 18.9, 
      trend: 'up',
      icon: <DollarSign className="metric-icon" />,
      color: '#ef4444'
    }
  ];

  const trafficData = [
    { month: 'Jan', visitors: 35000, pageViews: 125000, sessions: 28000, bounceRate: 48.2 },
    { month: 'Feb', visitors: 38000, pageViews: 142000, sessions: 32000, bounceRate: 46.8 },
    { month: 'Mar', visitors: 42000, pageViews: 168000, sessions: 36000, bounceRate: 45.1 },
    { month: 'Apr', visitors: 45000, pageViews: 195000, sessions: 40000, bounceRate: 44.3 },
    { month: 'May', visitors: 48000, pageViews: 220000, sessions: 43000, bounceRate: 43.7 },
    { month: 'Jun', visitors: 52000, pageViews: 250000, sessions: 47000, bounceRate: 42.1 }
  ];

  const sourceData = [
    { name: 'Organic Search', value: 45, visitors: 23400, color: '#6366f1' },
    { name: 'Direct', value: 25, visitors: 13000, color: '#8b5cf6' },
    { name: 'Social Media', value: 15, visitors: 7800, color: '#06b6d4' },
    { name: 'Email', value: 10, visitors: 5200, color: '#10b981' },
    { name: 'Referral', value: 5, visitors: 2600, color: '#f59e0b' }
  ];

  const deviceData = [
    { device: 'Desktop', percentage: 55, visitors: 28600, color: '#6366f1' },
    { device: 'Mobile', percentage: 35, visitors: 18200, color: '#8b5cf6' },
    { device: 'Tablet', percentage: 10, visitors: 5200, color: '#06b6d4' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="tab-icon" /> },
    { id: 'traffic', label: 'Traffic', icon: <LineChart className="tab-icon" /> },
    { id: 'sources', label: 'Sources', icon: <PieChartIcon className="tab-icon" /> },
    { id: 'insights', label: 'Insights', icon: <Brain className="tab-icon" /> }
  ];

  const dateRanges = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' }
  ];

  // Computed metrics
  const totalVisitors = useMemo(() => trafficData.reduce((sum, item) => sum + item.visitors, 0), [trafficData]);
  const totalPageViews = useMemo(() => trafficData.reduce((sum, item) => sum + item.pageViews, 0), [trafficData]);
  const avgBounceRate = useMemo(() => trafficData.reduce((sum, item) => sum + item.bounceRate, 0) / trafficData.length, [trafficData]);
  const totalSessions = useMemo(() => trafficData.reduce((sum, item) => sum + item.sessions, 0), [trafficData]);

  // Functional handlers
  const handleDateRangeChange = (newRange: string) => {
    setIsLoading(true);
    setDateRange(newRange);
    setTimeout(() => {
      setIsLoading(false);
      setRefreshKey(prev => prev + 1);
    }, 1000);
  };

  const handleExport = async (type: 'pdf' | 'csv' | 'excel') => {
    setExportStatus('exporting');
    
    try {
      if (type === 'pdf') {
        const pdfContent = generateAnalyticsPDF();
        downloadPDF(pdfContent, 'analytics-report.pdf');
      } else if (type === 'csv') {
        const csvContent = generateAnalyticsCSV();
        downloadCSV(csvContent, 'analytics-data.csv');
      } else if (type === 'excel') {
        const excelContent = generateAnalyticsExcel();
        downloadExcel(excelContent, 'analytics-data.xlsx');
      }
      
      setExportStatus('success');
      setTimeout(() => setExportStatus('idle'), 2000);
    } catch (error) {
      setExportStatus('error');
      setTimeout(() => setExportStatus('idle'), 2000);
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setRefreshKey(prev => prev + 1);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const generateAnalyticsPDF = () => {
    return `
      Analytics Report
      Generated: ${new Date().toLocaleDateString()}
      
      Total Visitors: ${totalVisitors.toLocaleString()}
      Total Page Views: ${totalPageViews.toLocaleString()}
      Average Bounce Rate: ${avgBounceRate.toFixed(1)}%
      Total Sessions: ${totalSessions.toLocaleString()}
      
      Traffic Sources:
      ${sourceData.map(source => `- ${source.name}: ${source.value}% (${source.visitors.toLocaleString()} visitors)`).join('\n')}
      
      Device Breakdown:
      ${deviceData.map(device => `- ${device.device}: ${device.percentage}% (${device.visitors.toLocaleString()} visitors)`).join('\n')}
    `;
  };

  const generateAnalyticsCSV = () => {
    const headers = ['Month', 'Visitors', 'Page Views', 'Sessions', 'Bounce Rate'];
    const rows = trafficData.map(item => [
      item.month,
      item.visitors,
      item.pageViews,
      item.sessions,
      item.bounceRate
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  const generateAnalyticsExcel = () => {
    return generateAnalyticsCSV();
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

  const renderOverview = () => (
    <div className="analytics-overview">
      <div className="metrics-grid">
        {analyticsData.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-header">
              {metric.icon}
              <span className="metric-label">{metric.metric}</span>
            </div>
            <div className="metric-value">
              {metric.metric === 'Conversion Rate' || metric.metric === 'Bounce Rate' 
                ? `${metric.value}%` 
                : metric.metric === 'Avg Session' 
                ? `${metric.value}m` 
                : metric.value.toLocaleString()
              }
            </div>
            <div className={`metric-change ${metric.trend === 'up' ? 'positive' : 'negative'}`}>
              {metric.trend === 'up' ? <ArrowUp className="change-icon" /> : <ArrowDown className="change-icon" />}
              {Math.abs(metric.change)}% vs last month
            </div>
          </div>
        ))}
      </div>

      <div className="chart-section">
        <div className="chart-header">
          <h3>Traffic Overview</h3>
          <div className="chart-actions">
            <button className="chart-action-btn">
              <Filter className="action-icon" />
              Filter
            </button>
            <button 
              className="chart-action-btn"
              onClick={() => handleExport('pdf')}
              disabled={exportStatus === 'exporting'}
            >
              {exportStatus === 'exporting' ? (
                <Loader2 className="action-icon animate-spin" />
              ) : (
                <Download className="action-icon" />
              )}
              Export
            </button>
          </div>
        </div>
        <div className="chart-content">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={trafficData}>
              <defs>
                <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="pageViewsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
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
              />
              <Area 
                type="monotone" 
                dataKey="visitors" 
                stroke="#6366f1" 
                fill="url(#visitorsGradient)" 
                strokeWidth={3}
              />
              <Area 
                type="monotone" 
                dataKey="pageViews" 
                stroke="#8b5cf6" 
                fill="url(#pageViewsGradient)" 
                strokeWidth={3}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderTraffic = () => (
    <div className="traffic-analysis">
      <div className="traffic-header">
        <h3>Traffic Analysis</h3>
        <div className="traffic-actions">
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

      <div className="traffic-charts">
        <div className="chart-section">
          <div className="chart-header">
            <h4>Visitors & Page Views</h4>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={trafficData}>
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
                <Line 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', strokeWidth: 2, r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="pageViews" 
                  stroke="#8b5cf6" 
                  strokeWidth={3}
                  dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-section">
          <div className="chart-header">
            <h4>Bounce Rate Trend</h4>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="bounceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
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
                  formatter={(value) => [`${value}%`, 'Bounce Rate']}
                />
                <Area 
                  type="monotone" 
                  dataKey="bounceRate" 
                  stroke="#ef4444" 
                  fill="url(#bounceGradient)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSources = () => (
    <div className="sources-analysis">
      <div className="sources-header">
        <h3>Traffic Sources</h3>
        <div className="sources-actions">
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
        </div>
      </div>

      <div className="sources-content">
        <div className="sources-chart">
          <div className="chart-header">
            <h4>Traffic Source Distribution</h4>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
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
                    `${props.payload.visitors.toLocaleString()} visitors`, 
                    name
                  ]}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="sources-list">
          <div className="sources-header">
            <h4>Source Details</h4>
          </div>
          <div className="sources-items">
            {sourceData.map((source, index) => (
              <div key={index} className="source-item">
                <div className="source-info">
                  <span className="source-name">{source.name}</span>
                  <span className="source-percentage">{source.value}%</span>
                </div>
                <div className="source-visitors">{source.visitors.toLocaleString()} visitors</div>
                <div className="source-bar">
                  <div 
                    className="source-bar-fill" 
                    style={{ width: `${source.value}%`, background: source.color }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="device-analysis">
        <div className="chart-section">
          <div className="chart-header">
            <h3>Device Breakdown</h3>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={deviceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="device" stroke="rgba(255,255,255,0.7)" />
                <YAxis stroke="rgba(255,255,255,0.7)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value) => [`${value.toLocaleString()} visitors`, 'Visitors']}
                />
                <Bar dataKey="visitors" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInsights = () => (
    <div className="insights-analysis">
      <div className="insights-header">
        <h3>AI-Powered Insights</h3>
        <div className="insights-actions">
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
            Refresh Insights
          </button>
          <button 
            className="action-btn primary"
            onClick={() => handleExport('pdf')}
            disabled={exportStatus === 'exporting'}
          >
            {exportStatus === 'exporting' ? (
              <Loader2 className="btn-icon animate-spin" />
            ) : (
              <Download className="btn-icon" />
            )}
            Export Insights
          </button>
        </div>
      </div>

      <div className="insights-content">
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-header">
              <Brain className="insight-icon" />
              <h4>Performance Insights</h4>
            </div>
            <div className="insight-content">
              <div className="insight-item">
                <span className="insight-label">Traffic Growth</span>
                <span className="insight-value positive">+15.2%</span>
              </div>
              <div className="insight-item">
                <span className="insight-label">Conversion Optimization</span>
                <span className="insight-value neutral">Needs Attention</span>
              </div>
              <div className="insight-item">
                <span className="insight-label">Mobile Performance</span>
                <span className="insight-value positive">Excellent</span>
              </div>
            </div>
          </div>

          <div className="insight-card">
            <div className="insight-header">
              <TargetIcon className="insight-icon" />
              <h4>Recommendations</h4>
            </div>
            <div className="insight-content">
              <div className="recommendation-item">
                <span className="recommendation-text">Improve page load speed for better user experience</span>
                <span className="recommendation-priority high">High Priority</span>
              </div>
              <div className="recommendation-item">
                <span className="recommendation-text">Optimize mobile checkout flow</span>
                <span className="recommendation-priority medium">Medium Priority</span>
              </div>
              <div className="recommendation-item">
                <span className="recommendation-text">A/B test new landing page design</span>
                <span className="recommendation-priority low">Low Priority</span>
              </div>
            </div>
          </div>
        </div>

        <div className="insights-chart">
          <div className="chart-section">
            <div className="chart-header">
              <h3>Performance Trends</h3>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <RechartsLineChart data={trafficData}>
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
                  <Line 
                    type="monotone" 
                    dataKey="visitors" 
                    stroke="#6366f1" 
                    strokeWidth={3}
                    dot={{ fill: '#6366f1', strokeWidth: 2, r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="sessions" 
                    stroke="#8b5cf6" 
                    strokeWidth={3}
                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="analytics-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-title">
          <BarChart3 className="title-icon" />
          <div>
            <h1>Analytics</h1>
            <p>Comprehensive analytics and insights for your business</p>
          </div>
        </div>
        
        <div className="page-actions">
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
        </div>
      </div>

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
        {activeTab === 'traffic' && renderTraffic()}
        {activeTab === 'sources' && renderSources()}
        {activeTab === 'insights' && renderInsights()}
      </div>
    </div>
  );
};

export default Analytics;
