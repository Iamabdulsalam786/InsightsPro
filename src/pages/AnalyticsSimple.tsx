import React, { useState } from 'react';
import { BarChart3, TrendingUp, PieChart as PieChartIcon, LineChart, Target, Download, RefreshCw, ArrowUp, ArrowDown, Users, ShoppingCart, Star, Search, Loader2, Activity, Zap, Brain } from 'lucide-react';

const AnalyticsSimple: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="tab-icon" /> },
    { id: 'traffic', label: 'Traffic', icon: <LineChart className="tab-icon" /> },
    { id: 'sources', label: 'Sources', icon: <PieChartIcon className="tab-icon" /> },
    { id: 'insights', label: 'Insights', icon: <Brain className="tab-icon" /> }
  ];

  const renderOverview = () => (
    <div className="analytics-overview">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <Users className="metric-icon" />
            <span className="metric-label">Total Visitors</span>
          </div>
          <div className="metric-value">52,000</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +15.2% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Activity className="metric-icon" />
            <span className="metric-label">Page Views</span>
          </div>
          <div className="metric-value">250,000</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +12.5% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Target className="metric-icon" />
            <span className="metric-label">Conversion Rate</span>
          </div>
          <div className="metric-value">3.2%</div>
          <div className="metric-change negative">
            <ArrowDown className="change-icon" />
            -2.1% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <Zap className="metric-icon" />
            <span className="metric-label">Avg Session</span>
          </div>
          <div className="metric-value">4.2m</div>
          <div className="metric-change positive">
            <TrendingUp className="change-icon" />
            +15.7% vs last month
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
        {activeTab === 'traffic' && (
          <div className="page-placeholder">
            <h2>Traffic Analysis</h2>
            <p>Traffic charts and analysis coming soon...</p>
          </div>
        )}
        {activeTab === 'sources' && (
          <div className="page-placeholder">
            <h2>Traffic Sources</h2>
            <p>Source analysis coming soon...</p>
          </div>
        )}
        {activeTab === 'insights' && (
          <div className="page-placeholder">
            <h2>AI-Powered Insights</h2>
            <p>Smart insights and recommendations coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsSimple;
