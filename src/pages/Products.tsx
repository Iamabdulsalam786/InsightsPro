import React, { useState, useMemo, useEffect } from 'react';
import { Package, TrendingUp, TrendingDown, BarChart3, PieChart as PieChartIcon, LineChart, Target, Calendar, Filter, Download, RefreshCw, ArrowUp, ArrowDown, Users, ShoppingCart, Percent, Star, Eye, Edit, Trash2, Plus, Search, Loader2, CheckCircle, AlertCircle, DollarSign } from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, AreaChart, Area, ComposedChart, Scatter, ScatterChart, RadialBarChart, RadialBar, Pie } from 'recharts';

const Products: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('30d');
  const [isLoading, setIsLoading] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'exporting' | 'success' | 'error'>('idle');
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [refreshKey, setRefreshKey] = useState(0);

  // Comprehensive products data
  const productsData = [
    { 
      id: 1, 
      name: 'Premium Widget Pro', 
      category: 'Electronics', 
      price: 299.99, 
      cost: 150.00, 
      stock: 45, 
      sales: 8500, 
      units: 28, 
      growth: 12.5, 
      rating: 4.8, 
      status: 'active',
      description: 'High-performance widget with advanced features',
      sku: 'PWP-001',
      margin: 50.0
    },
    { 
      id: 2, 
      name: 'Smart Home Hub', 
      category: 'Smart Home', 
      price: 199.99, 
      cost: 120.00, 
      stock: 38, 
      sales: 7200, 
      units: 36, 
      growth: 8.3, 
      rating: 4.6, 
      status: 'active',
      description: 'Central control hub for smart home devices',
      sku: 'SHH-002',
      margin: 40.0
    },
    { 
      id: 3, 
      name: 'Wireless Headphones', 
      category: 'Audio', 
      price: 149.99, 
      cost: 80.00, 
      stock: 52, 
      sales: 6800, 
      units: 45, 
      growth: 15.2, 
      rating: 4.7, 
      status: 'active',
      description: 'Premium wireless headphones with noise cancellation',
      sku: 'WH-003',
      margin: 46.7
    },
    { 
      id: 4, 
      name: 'Fitness Tracker', 
      category: 'Wearables', 
      price: 99.99, 
      cost: 60.00, 
      stock: 41, 
      sales: 5500, 
      units: 55, 
      growth: -2.1, 
      rating: 4.3, 
      status: 'active',
      description: 'Advanced fitness tracking with health monitoring',
      sku: 'FT-004',
      margin: 40.0
    },
    { 
      id: 5, 
      name: 'Gaming Mouse', 
      category: 'Gaming', 
      price: 79.99, 
      cost: 45.00, 
      stock: 28, 
      sales: 4200, 
      units: 52, 
      growth: 6.7, 
      rating: 4.5, 
      status: 'active',
      description: 'High-precision gaming mouse with RGB lighting',
      sku: 'GM-005',
      margin: 43.8
    },
    { 
      id: 6, 
      name: 'Bluetooth Speaker', 
      category: 'Audio', 
      price: 89.99, 
      cost: 50.00, 
      stock: 0, 
      sales: 0, 
      units: 0, 
      growth: 0, 
      rating: 4.2, 
      status: 'out_of_stock',
      description: 'Portable Bluetooth speaker with excellent sound quality',
      sku: 'BS-006',
      margin: 44.4
    }
  ];

  const categories = [
    { name: 'Electronics', count: 1, color: '#6366f1' },
    { name: 'Smart Home', count: 1, color: '#8b5cf6' },
    { name: 'Audio', count: 2, color: '#06b6d4' },
    { name: 'Wearables', count: 1, color: '#10b981' },
    { name: 'Gaming', count: 1, color: '#f59e0b' }
  ];

  const performanceData = [
    { month: 'Jan', revenue: 12000, units: 45, products: 5 },
    { month: 'Feb', revenue: 15000, units: 52, products: 5 },
    { month: 'Mar', revenue: 18000, units: 61, products: 5 },
    { month: 'Apr', revenue: 22000, units: 73, products: 6 },
    { month: 'May', revenue: 25000, units: 82, products: 6 },
    { month: 'Jun', revenue: 28000, units: 91, products: 6 }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="tab-icon" /> },
    { id: 'products', label: 'Products', icon: <Package className="tab-icon" /> },
    { id: 'performance', label: 'Performance', icon: <TrendingUp className="tab-icon" /> },
    { id: 'analytics', label: 'Analytics', icon: <PieChartIcon className="tab-icon" /> }
  ];

  const dateRanges = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' }
  ];

  // Computed metrics
  const totalProducts = useMemo(() => productsData.length, [productsData]);
  const totalRevenue = useMemo(() => productsData.reduce((sum, product) => sum + product.sales, 0), [productsData]);
  const totalUnits = useMemo(() => productsData.reduce((sum, product) => sum + product.units, 0), [productsData]);
  const avgRating = useMemo(() => productsData.reduce((sum, product) => sum + product.rating, 0) / productsData.length, [productsData]);
  const avgGrowth = useMemo(() => productsData.reduce((sum, product) => sum + product.growth, 0) / productsData.length, [productsData]);
  const totalStock = useMemo(() => productsData.reduce((sum, product) => sum + product.stock, 0), [productsData]);

  // Filter products based on search and filters
  const filteredProducts = useMemo(() => {
    return productsData.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || product.status === selectedStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [productsData, searchQuery, selectedCategory, selectedStatus]);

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
        const pdfContent = generateProductsPDF();
        downloadPDF(pdfContent, 'products-report.pdf');
      } else if (type === 'csv') {
        const csvContent = generateProductsCSV();
        downloadCSV(csvContent, 'products-data.csv');
      } else if (type === 'excel') {
        const excelContent = generateProductsExcel();
        downloadExcel(excelContent, 'products-data.xlsx');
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

  const generateProductsPDF = () => {
    return `
      Products Analysis Report
      Generated: ${new Date().toLocaleDateString()}
      
      Total Products: ${totalProducts}
      Total Revenue: $${totalRevenue.toLocaleString()}
      Total Units Sold: ${totalUnits}
      Average Rating: ${avgRating.toFixed(1)}/5
      Average Growth: ${avgGrowth.toFixed(1)}%
      Total Stock: ${totalStock} units
      
      Top Products:
      ${productsData.slice(0, 5).map((product, index) => 
        `${index + 1}. ${product.name} - $${product.sales.toLocaleString()} (${product.units} units)`
      ).join('\n')}
      
      Categories:
      ${categories.map(cat => `- ${cat.name}: ${cat.count} products`).join('\n')}
    `;
  };

  const generateProductsCSV = () => {
    const headers = ['Name', 'Category', 'Price', 'Cost', 'Stock', 'Sales', 'Units', 'Growth', 'Rating', 'Status'];
    const rows = productsData.map(product => [
      product.name,
      product.category,
      product.price,
      product.cost,
      product.stock,
      product.sales,
      product.units,
      product.growth,
      product.rating,
      product.status
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  const generateProductsExcel = () => {
    return generateProductsCSV();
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
    <div className="products-overview">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <Package className="metric-icon" />
            <span className="metric-label">Total Products</span>
          </div>
          <div className="metric-value">{totalProducts}</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +2 this month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <DollarSign className="metric-icon" />
            <span className="metric-label">Total Revenue</span>
          </div>
          <div className="metric-value">${totalRevenue.toLocaleString()}</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +15.2% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <ShoppingCart className="metric-icon" />
            <span className="metric-label">Units Sold</span>
          </div>
          <div className="metric-value">{totalUnits}</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +8.7% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Star className="metric-icon" />
            <span className="metric-label">Avg Rating</span>
          </div>
          <div className="metric-value">{avgRating.toFixed(1)}/5</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +0.2 vs last month
          </div>
        </div>
      </div>

      <div className="chart-section">
        <div className="chart-header">
          <h3>Product Performance</h3>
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
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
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
                formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#6366f1" 
                fill="url(#revenueGradient)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="products-list">
      <div className="products-header">
        <div className="products-search">
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
        <div className="products-filters">
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat.name} value={cat.name}>{cat.name}</option>
            ))}
          </select>
          <select 
            value={selectedStatus} 
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="out_of_stock">Out of Stock</option>
            <option value="discontinued">Discontinued</option>
          </select>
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

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-header">
              <div className="product-info">
                <h4 className="product-name">{product.name}</h4>
                <p className="product-sku">{product.sku}</p>
                <p className="product-category">{product.category}</p>
              </div>
              <div className="product-status">
                <span className={`status-badge ${product.status}`}>
                  {product.status.replace('_', ' ')}
                </span>
              </div>
            </div>

            <div className="product-metrics">
              <div className="metric-row">
                <span className="metric-label">Price</span>
                <span className="metric-value">${product.price}</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Sales</span>
                <span className="metric-value">${product.sales.toLocaleString()}</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Units</span>
                <span className="metric-value">{product.units}</span>
              </div>
              <div className="metric-row">
                <span className="metric-label">Stock</span>
                <span className="metric-value">{product.stock}</span>
              </div>
            </div>

            <div className="product-performance">
              <div className="performance-item">
                <span className="performance-label">Growth</span>
                <span className={`performance-value ${product.growth > 0 ? 'positive' : 'negative'}`}>
                  {product.growth > 0 ? '+' : ''}{product.growth}%
                </span>
              </div>
              <div className="performance-item">
                <span className="performance-label">Rating</span>
                <div className="rating">
                  <Star className="star-icon" />
                  <span>{product.rating}</span>
                </div>
              </div>
            </div>

            <div className="product-actions">
              <button className="action-btn-small">
                <Eye className="btn-icon" />
                View
              </button>
              <button className="action-btn-small">
                <Edit className="btn-icon" />
                Edit
              </button>
              <button className="action-btn-small danger">
                <Trash2 className="btn-icon" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPerformance = () => (
    <div className="performance-analysis">
      <div className="performance-header">
        <h3>Product Performance Analysis</h3>
        <div className="performance-actions">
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

      <div className="performance-charts">
        <div className="chart-section">
          <div className="chart-header">
            <h4>Revenue by Product</h4>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productsData.slice(0, 5)}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.7)" />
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
                <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-section">
          <div className="chart-header">
            <h4>Product Categories</h4>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={categories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {categories.map((entry, index) => (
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
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="products-analytics">
      <div className="analytics-header">
        <h3>Product Analytics</h3>
        <div className="analytics-actions">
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
            ) : (
              <Download className="btn-icon" />
            )}
            Export Report
          </button>
        </div>
      </div>

      <div className="analytics-content">
        <div className="analytics-grid">
          <div className="analytics-card">
            <h4>Top Performing Products</h4>
            <div className="top-products">
              {productsData.slice(0, 3).map((product, index) => (
                <div key={product.id} className="top-product-item">
                  <div className="product-rank">#{index + 1}</div>
                  <div className="product-info">
                    <h5>{product.name}</h5>
                    <p>${product.sales.toLocaleString()} in sales</p>
                  </div>
                  <div className="product-growth">
                    <span className={`growth-value ${product.growth > 0 ? 'positive' : 'negative'}`}>
                      {product.growth > 0 ? '+' : ''}{product.growth}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="analytics-card">
            <h4>Category Performance</h4>
            <div className="category-list">
              {categories.map(category => (
                <div key={category.name} className="category-item">
                  <div className="category-info">
                    <span className="category-name">{category.name}</span>
                    <span className="category-count">{category.count} products</span>
                  </div>
                  <div className="category-bar">
                    <div 
                      className="category-bar-fill" 
                      style={{ 
                        width: `${(category.count / totalProducts) * 100}%`, 
                        backgroundColor: category.color 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-title">
          <Package className="title-icon" />
          <div>
            <h1>Products</h1>
            <p>Manage your product catalog and analyze performance</p>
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
          <button className="action-btn primary">
            <Plus className="btn-icon" />
            Add Product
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
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'performance' && renderPerformance()}
        {activeTab === 'analytics' && renderAnalytics()}
      </div>
    </div>
  );
};

export default Products;
