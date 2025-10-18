import React, { useState, useMemo } from 'react';
import { TrendingUp, Calendar, Filter, Download, RefreshCw, BarChart3, LineChart, PieChart, ArrowUp, ArrowDown, Users, ShoppingCart, DollarSign, Target } from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, AreaChart, Area, Pie } from 'recharts';

const SalesTrends: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('30d');

  // Comprehensive sales data
  const salesData = [
    { month: 'Jan', sales: 12000, orders: 45, customers: 38, revenue: 11500, profit: 2300, avgOrder: 267 },
    { month: 'Feb', sales: 15000, orders: 52, customers: 42, revenue: 14200, profit: 3100, avgOrder: 288 },
    { month: 'Mar', sales: 18000, orders: 61, customers: 48, revenue: 17100, profit: 3800, avgOrder: 295 },
    { month: 'Apr', sales: 22000, orders: 73, customers: 55, revenue: 20900, profit: 4500, avgOrder: 301 },
    { month: 'May', sales: 25000, orders: 82, customers: 62, revenue: 23800, profit: 5200, avgOrder: 305 },
    { month: 'Jun', sales: 28000, orders: 91, customers: 68, revenue: 26600, profit: 5800, avgOrder: 308 }
  ];

  const topProducts = [
    { name: 'Premium Widget Pro', sales: 8500, growth: 12.5, units: 45, category: 'Electronics' },
    { name: 'Smart Home Hub', sales: 7200, growth: 8.3, units: 38, category: 'Smart Home' },
    { name: 'Wireless Headphones', sales: 6800, growth: 15.2, units: 52, category: 'Audio' },
    { name: 'Fitness Tracker', sales: 5500, growth: -2.1, units: 41, category: 'Wearables' },
    { name: 'Gaming Mouse', sales: 4200, growth: 6.7, units: 28, category: 'Gaming' }
  ];

  const categoryData = [
    { name: 'Electronics', value: 35, sales: 12000, color: '#6366f1' },
    { name: 'Smart Home', value: 25, sales: 8500, color: '#8b5cf6' },
    { name: 'Audio', value: 20, sales: 6800, color: '#06b6d4' },
    { name: 'Wearables', value: 15, sales: 5500, color: '#10b981' },
    { name: 'Gaming', value: 5, sales: 4200, color: '#f59e0b' }
  ];

  const weeklyData = [
    { week: 'Week 1', sales: 4500, orders: 18, customers: 15 },
    { week: 'Week 2', sales: 5200, orders: 21, customers: 17 },
    { week: 'Week 3', sales: 4800, orders: 19, customers: 16 },
    { week: 'Week 4', sales: 6100, orders: 24, customers: 20 }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="tab-icon" /> },
    { id: 'trends', label: 'Trends', icon: <LineChart className="tab-icon" /> },
    { id: 'products', label: 'Top Products', icon: <PieChart className="tab-icon" /> }
  ];

  const dateRanges = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' }
  ];

  // Computed metrics
  const totalSales = useMemo(() => salesData.reduce((sum, item) => sum + item.sales, 0), [salesData]);
  const totalOrders = useMemo(() => salesData.reduce((sum, item) => sum + item.orders, 0), [salesData]);
  const totalCustomers = useMemo(() => salesData.reduce((sum, item) => sum + item.customers, 0), [salesData]);
  const avgOrderValue = useMemo(() => totalSales / totalOrders, [totalSales, totalOrders]);
  
  const salesGrowth = useMemo(() => {
    const current = salesData[salesData.length - 1].sales;
    const previous = salesData[salesData.length - 2].sales;
    return ((current - previous) / previous * 100).toFixed(1);
  }, [salesData]);

  const ordersGrowth = useMemo(() => {
    const current = salesData[salesData.length - 1].orders;
    const previous = salesData[salesData.length - 2].orders;
    return ((current - previous) / previous * 100).toFixed(1);
  }, [salesData]);

  const customersGrowth = useMemo(() => {
    const current = salesData[salesData.length - 1].customers;
    const previous = salesData[salesData.length - 2].customers;
    return ((current - previous) / previous * 100).toFixed(1);
  }, [salesData]);

  const avgOrderGrowth = useMemo(() => {
    const current = salesData[salesData.length - 1].avgOrder;
    const previous = salesData[salesData.length - 2].avgOrder;
    return ((current - previous) / previous * 100).toFixed(1);
  }, [salesData]);

  const renderOverview = () => (
    <div className="sales-overview">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <DollarSign className="metric-icon" />
            <span className="metric-label">Total Sales</span>
          </div>
          <div className="metric-value">${totalSales.toLocaleString()}</div>
          <div className={`metric-change ${parseFloat(salesGrowth) > 0 ? 'positive' : 'negative'}`}>
            {parseFloat(salesGrowth) > 0 ? <ArrowUp className="change-icon" /> : <ArrowDown className="change-icon" />}
            {Math.abs(parseFloat(salesGrowth))}% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <ShoppingCart className="metric-icon" />
            <span className="metric-label">Total Orders</span>
          </div>
          <div className="metric-value">{totalOrders}</div>
          <div className={`metric-change ${parseFloat(ordersGrowth) > 0 ? 'positive' : 'negative'}`}>
            {parseFloat(ordersGrowth) > 0 ? <ArrowUp className="change-icon" /> : <ArrowDown className="change-icon" />}
            {Math.abs(parseFloat(ordersGrowth))}% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Users className="metric-icon" />
            <span className="metric-label">New Customers</span>
          </div>
          <div className="metric-value">{totalCustomers}</div>
          <div className={`metric-change ${parseFloat(customersGrowth) > 0 ? 'positive' : 'negative'}`}>
            {parseFloat(customersGrowth) > 0 ? <ArrowUp className="change-icon" /> : <ArrowDown className="change-icon" />}
            {Math.abs(parseFloat(customersGrowth))}% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Target className="metric-icon" />
            <span className="metric-label">Average Order Value</span>
          </div>
          <div className="metric-value">${avgOrderValue.toFixed(0)}</div>
          <div className={`metric-change ${parseFloat(avgOrderGrowth) > 0 ? 'positive' : 'negative'}`}>
            {parseFloat(avgOrderGrowth) > 0 ? <ArrowUp className="change-icon" /> : <ArrowDown className="change-icon" />}
            {Math.abs(parseFloat(avgOrderGrowth))}% vs last month
          </div>
        </div>
      </div>

      <div className="chart-section">
        <div className="chart-header">
          <h3>Sales Performance Trend</h3>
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
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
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
                formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']}
              />
              <Area 
                type="monotone" 
                dataKey="sales" 
                stroke="#6366f1" 
                fillOpacity={1} 
                fill="url(#salesGradient)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-section">
        <div className="chart-header">
          <h3>Orders vs Customers</h3>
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
            <BarChart data={salesData}>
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
              <Bar dataKey="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="customers" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderTrends = () => (
    <div className="sales-trends">
      <div className="trends-header">
        <h3>Sales Trends Analysis</h3>
        <div className="trends-controls">
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="date-select"
          >
            {dateRanges.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="trends-content">
        <div className="trend-card">
          <div className="trend-header">
            <h4>Monthly Sales Trend</h4>
            <span className="trend-indicator positive">↗ Growing</span>
          </div>
          <div className="trend-chart">
            <ResponsiveContainer width="100%" height={250}>
              <RechartsLineChart data={salesData}>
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
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#6366f1', strokeWidth: 2 }}
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="trend-card">
          <div className="trend-header">
            <h4>Sales by Category</h4>
            <span className="trend-indicator stable">→ Stable</span>
          </div>
          <div className="trend-chart">
            <ResponsiveContainer width="100%" height={250}>
              <RechartsPieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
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
                  formatter={(value, name) => [`${value}%`, name]}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="trends-content">
        <div className="trend-card">
          <div className="trend-header">
            <h4>Revenue vs Profit Trend</h4>
            <span className="trend-indicator positive">↗ Growing</span>
          </div>
          <div className="trend-chart">
            <ResponsiveContainer width="100%" height={250}>
              <RechartsLineChart data={salesData}>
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
                  dataKey="revenue" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="profit" 
                  stroke="#f59e0b" 
                  strokeWidth={3}
                  dot={{ fill: '#f59e0b', strokeWidth: 2, r: 6 }}
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="trend-card">
          <div className="trend-header">
            <h4>Weekly Performance</h4>
            <span className="trend-indicator positive">↗ Growing</span>
          </div>
          <div className="trend-chart">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="week" stroke="rgba(255,255,255,0.7)" />
                <YAxis stroke="rgba(255,255,255,0.7)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                />
                <Bar dataKey="sales" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="top-products">
      <div className="products-header">
        <h3>Top Performing Products</h3>
        <div className="products-actions">
          <button className="refresh-btn">
            <RefreshCw className="btn-icon" />
            Refresh
          </button>
          <button className="export-btn">
            <Download className="btn-icon" />
            Export
          </button>
        </div>
      </div>

      <div className="products-grid">
        <div className="products-list">
          {topProducts.map((product, index) => (
            <div key={index} className="product-item">
              <div className="product-rank">#{index + 1}</div>
              <div className="product-info">
                <h4 className="product-name">{product.name}</h4>
                <p className="product-category">{product.category}</p>
                <p className="product-sales">${product.sales.toLocaleString()} in sales</p>
                <p className="product-units">{product.units} units sold</p>
              </div>
              <div className="product-growth">
                <span className={`growth-value ${product.growth > 0 ? 'positive' : 'negative'}`}>
                  {product.growth > 0 ? '+' : ''}{product.growth}%
                </span>
                <div className="growth-indicator">
                  {product.growth > 0 ? <ArrowUp className="growth-arrow" /> : <ArrowDown className="growth-arrow" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="products-chart">
          <div className="chart-header">
            <h4>Product Performance Distribution</h4>
            <span className="chart-subtitle">Sales by product category</span>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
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
                    `$${props.payload.sales.toLocaleString()}`, 
                    name
                  ]}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="products-summary">
        <div className="summary-card">
          <div className="summary-header">
            <h4>Total Product Sales</h4>
            <span className="summary-value">${topProducts.reduce((sum, product) => sum + product.sales, 0).toLocaleString()}</span>
          </div>
          <div className="summary-details">
            <div className="summary-item">
              <span className="summary-label">Total Units</span>
              <span className="summary-number">{topProducts.reduce((sum, product) => sum + product.units, 0)}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Average Growth</span>
                <span className="summary-number">
                  {((topProducts.reduce((sum, product) => sum + product.growth, 0) / topProducts.length)).toFixed(1)}%
                </span>
            </div>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-header">
            <h4>Best Performing Category</h4>
            <span className="summary-value">{categoryData[0].name}</span>
          </div>
          <div className="summary-details">
            <div className="summary-item">
              <span className="summary-label">Market Share</span>
              <span className="summary-number">{categoryData[0].value}%</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Sales</span>
              <span className="summary-number">${categoryData[0].sales.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="sales-trends-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-title">
          <TrendingUp className="title-icon" />
          <div>
            <h1>Sales Trends</h1>
            <p>Analyze your sales performance and identify growth opportunities</p>
          </div>
        </div>
        
        <div className="page-actions">
          <button className="action-btn secondary">
            <Calendar className="btn-icon" />
            Date Range
          </button>
          <button className="action-btn secondary">
            <Filter className="btn-icon" />
            Filters
          </button>
          <button className="action-btn primary">
            <Download className="btn-icon" />
            Export Report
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
        {activeTab === 'trends' && renderTrends()}
        {activeTab === 'products' && renderProducts()}
      </div>
    </div>
  );
};

export default SalesTrends;
