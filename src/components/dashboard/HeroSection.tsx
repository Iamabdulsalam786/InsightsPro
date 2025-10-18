import React from 'react';
import { TrendingUp, DollarSign, ShoppingCart, Users, ArrowUpRight, ArrowDownRight, Activity, Zap } from 'lucide-react';

const HeroSection: React.FC = () => {
  const metrics = [
    {
      title: 'Total Sales',
      value: '$45,231',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: <TrendingUp className="metric-icon" />,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'rgba(59, 130, 246, 0.1)',
      borderColor: 'rgba(59, 130, 246, 0.2)'
    },
    {
      title: 'Revenue',
      value: '$32,450',
      change: '+8.2%',
      changeType: 'positive' as const,
      icon: <DollarSign className="metric-icon" />,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'rgba(34, 197, 94, 0.1)',
      borderColor: 'rgba(34, 197, 94, 0.2)'
    },
    {
      title: 'Orders',
      value: '1,234',
      change: '+15.3%',
      changeType: 'positive' as const,
      icon: <ShoppingCart className="metric-icon" />,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'rgba(168, 85, 247, 0.1)',
      borderColor: 'rgba(168, 85, 247, 0.2)'
    },
    {
      title: 'Customers',
      value: '892',
      change: '+5.7%',
      changeType: 'positive' as const,
      icon: <Users className="metric-icon" />,
      color: 'from-orange-500 to-red-500',
      bgColor: 'rgba(249, 115, 22, 0.1)',
      borderColor: 'rgba(249, 115, 22, 0.2)'
    }
  ];

  return (
    <div className="hero-section">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <div className="welcome-text">
            <h1 className="welcome-title">
              Welcome back, John! 👋
            </h1>
            <p className="welcome-subtitle">
              Here's what's happening with your business today.
            </p>
          </div>
          
          <div className="status-indicator">
            <div className="status-content">
              <div className="status-text">
                <p className="status-label">Last updated</p>
                <p className="status-time">2 minutes ago</p>
              </div>
              <div className="status-dot">
                <Activity className="status-icon" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-header">
              <div className={`metric-icon-container ${metric.color}`}>
                {metric.icon}
              </div>
              <div className={`metric-change ${metric.changeType}`}>
                {metric.changeType === 'positive' ? (
                  <ArrowUpRight className="change-icon" />
                ) : (
                  <ArrowDownRight className="change-icon" />
                )}
                <span>{metric.change}</span>
              </div>
            </div>
            
            <div className="metric-content">
              <p className="metric-title">{metric.title}</p>
              <p className="metric-value">{metric.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <div className="actions-content">
          <div className="actions-text">
            <h3 className="actions-title">
              Quick Actions
            </h3>
            <p className="actions-subtitle">
              Generate reports, export data, or schedule analytics updates.
            </p>
          </div>
          
          <div className="actions-buttons">
            <button className="action-button primary">
              <Zap className="button-icon" />
              Generate Report
            </button>
            <button className="action-button secondary">
              <TrendingUp className="button-icon" />
              Export Data
            </button>
            <button className="action-button secondary">
              <Activity className="button-icon" />
              Schedule Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;