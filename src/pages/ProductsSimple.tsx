import React, { useState } from 'react';
import { Package, TrendingUp, BarChart3, PieChart as PieChartIcon, LineChart, Target, Download, RefreshCw, ArrowUp, ArrowDown, Users, ShoppingCart, Star, Search, Loader2 } from 'lucide-react';

const ProductsSimple: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="tab-icon" /> },
    { id: 'products', label: 'Products', icon: <Package className="tab-icon" /> },
    { id: 'performance', label: 'Performance', icon: <TrendingUp className="tab-icon" /> },
    { id: 'analytics', label: 'Analytics', icon: <PieChartIcon className="tab-icon" /> }
  ];

  const renderOverview = () => (
    <div className="products-overview">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <Package className="metric-icon" />
            <span className="metric-label">Total Products</span>
          </div>
          <div className="metric-value">6</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +2 this month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <ShoppingCart className="metric-icon" />
            <span className="metric-label">Total Revenue</span>
          </div>
          <div className="metric-value">$32,200</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +15.2% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Users className="metric-icon" />
            <span className="metric-label">Units Sold</span>
          </div>
          <div className="metric-value">256</div>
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
          <div className="metric-value">4.6/5</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +0.2 vs last month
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
            onClick={() => setIsLoading(!isLoading)}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="btn-icon animate-spin" />
            ) : (
              <RefreshCw className="btn-icon" />
            )}
            Refresh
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
        {activeTab === 'products' && (
          <div className="page-placeholder">
            <h2>Products List</h2>
            <p>Product management features coming soon...</p>
          </div>
        )}
        {activeTab === 'performance' && (
          <div className="page-placeholder">
            <h2>Performance Analysis</h2>
            <p>Performance charts coming soon...</p>
          </div>
        )}
        {activeTab === 'analytics' && (
          <div className="page-placeholder">
            <h2>Product Analytics</h2>
            <p>Analytics features coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsSimple;
