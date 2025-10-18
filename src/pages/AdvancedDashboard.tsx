import React, { useState, useEffect } from 'react';
import { Grid, Layout, Maximize2, Settings, Zap, BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';
import InteractiveChart from '../components/charts/InteractiveChart';
import DashboardWidget from '../components/widgets/DashboardWidget';
import ThemeSwitcher from '../components/ui/ThemeSwitcher';
import AdvancedAnalytics from '../components/analytics/AdvancedAnalytics';
import LiveDashboard from '../components/dashboard/LiveDashboard';
import realTimeService from '../services/realTimeService';

interface Widget {
  id: string;
  title: string;
  type: 'chart' | 'metric' | 'table' | 'list';
  size: 'small' | 'medium' | 'large';
  position: { x: number; y: number };
  data: any;
}

const AdvancedDashboard: React.FC = () => {
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedWidget, setSelectedWidget] = useState<string | null>(null);
  const [liveData, setLiveData] = useState<any>(null);

  // Sample data for widgets
  const sampleData = {
    sales: [
      { name: 'Jan', value: 12000 },
      { name: 'Feb', value: 15000 },
      { name: 'Mar', value: 18000 },
      { name: 'Apr', value: 22000 },
      { name: 'May', value: 25000 },
      { name: 'Jun', value: 28000 }
    ],
    revenue: [
      { name: 'Q1', value: 45000 },
      { name: 'Q2', value: 52000 },
      { name: 'Q3', value: 48000 },
      { name: 'Q4', value: 55000 }
    ],
    customers: [
      { name: 'New', value: 1200 },
      { name: 'Returning', value: 800 },
      { name: 'Churned', value: 150 }
    ]
  };

  // Initialize default widgets
  useEffect(() => {
    const defaultWidgets: Widget[] = [
      {
        id: 'sales-chart',
        title: 'Sales Performance',
        type: 'chart',
        size: 'large',
        position: { x: 20, y: 20 },
        data: sampleData.sales
      },
      {
        id: 'revenue-metric',
        title: 'Total Revenue',
        type: 'metric',
        size: 'small',
        position: { x: 650, y: 20 },
        data: { value: 125000, change: 12.5, trend: 'up' }
      },
      {
        id: 'customers-chart',
        title: 'Customer Distribution',
        type: 'chart',
        size: 'medium',
        position: { x: 20, y: 450 },
        data: sampleData.customers
      },
      {
        id: 'analytics-widget',
        title: 'Advanced Analytics',
        type: 'chart',
        size: 'large',
        position: { x: 400, y: 450 },
        data: sampleData.sales
      }
    ];
    setWidgets(defaultWidgets);
  }, []);

  // Real-time data updates
  useEffect(() => {
    const handleMetricUpdate = (update: any) => {
      setLiveData(prev => ({ ...prev, [update.metric]: update.value }));
    };

    realTimeService.subscribe('metricUpdate', handleMetricUpdate);
    return () => realTimeService.unsubscribe('metricUpdate', handleMetricUpdate);
  }, []);

  const handleWidgetMove = (id: string, position: { x: number; y: number }) => {
    setWidgets(prev => prev.map(widget => 
      widget.id === id ? { ...widget, position } : widget
    ));
  };

  const handleWidgetResize = (id: string, size: 'small' | 'medium' | 'large') => {
    setWidgets(prev => prev.map(widget => 
      widget.id === id ? { ...widget, size } : widget
    ));
  };

  const handleWidgetRemove = (id: string) => {
    setWidgets(prev => prev.filter(widget => widget.id !== id));
  };

  const handleWidgetRefresh = (id: string) => {
    console.log('Refreshing widget:', id);
    // Implement widget refresh logic
  };

  const handleWidgetSettings = (id: string) => {
    setSelectedWidget(id);
    console.log('Opening settings for widget:', id);
  };

  const handleChartExport = () => {
    console.log('Exporting chart data');
  };

  const handleDataPointClick = (data: any) => {
    console.log('Data point clicked:', data);
  };

  const renderWidgetContent = (widget: Widget) => {
    switch (widget.type) {
      case 'chart':
        return (
          <InteractiveChart
            data={widget.data}
            type="line"
            title={widget.title}
            height={widget.size === 'small' ? 200 : widget.size === 'medium' ? 300 : 400}
            onDataPointClick={handleDataPointClick}
            onExport={handleChartExport}
          />
        );
      
      case 'metric':
        return (
          <div className="metric-widget">
            <div className="metric-value">
              ${widget.data.value.toLocaleString()}
            </div>
            <div className="metric-change">
              <span className={`change ${widget.data.trend}`}>
                {widget.data.change > 0 ? '+' : ''}{widget.data.change}%
              </span>
              <span className="change-label">vs last month</span>
            </div>
          </div>
        );
      
      case 'table':
        return (
          <div className="table-widget">
            <div className="table-header">
              <h4>Recent Activity</h4>
            </div>
            <div className="table-content">
              <div className="table-row">
                <span className="table-cell">New order #1234</span>
                <span className="table-cell">$1,250</span>
              </div>
              <div className="table-row">
                <span className="table-cell">Payment received</span>
                <span className="table-cell">$2,500</span>
              </div>
              <div className="table-row">
                <span className="table-cell">Refund processed</span>
                <span className="table-cell">-$150</span>
              </div>
            </div>
          </div>
        );
      
      case 'list':
        return (
          <div className="list-widget">
            <div className="list-header">
              <h4>Quick Actions</h4>
            </div>
            <div className="list-content">
              <button className="list-item">Generate Report</button>
              <button className="list-item">Export Data</button>
              <button className="list-item">Schedule Meeting</button>
              <button className="list-item">View Analytics</button>
            </div>
          </div>
        );
      
      default:
        return <div>Unknown widget type</div>;
    }
  };

  const renderSpecialWidget = (widget: Widget) => {
    if (widget.id === 'analytics-widget') {
      return <AdvancedAnalytics data={widget.data} type="sales" />;
    }
    return renderWidgetContent(widget);
  };

  return (
    <div className="advanced-dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1 className="dashboard-title">Advanced Dashboard</h1>
          <p className="dashboard-subtitle">Real-time analytics and insights</p>
        </div>
        
        <div className="header-right">
          <div className="header-actions">
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`action-btn ${isEditMode ? 'active' : ''}`}
              title="Edit Mode"
            >
              <Grid className="action-icon" />
              {isEditMode ? 'Exit Edit' : 'Edit'}
            </button>
            
            <button className="action-btn" title="Layout Settings">
              <Layout className="action-icon" />
              Layout
            </button>
            
            <button className="action-btn" title="Fullscreen">
              <Maximize2 className="action-icon" />
              Fullscreen
            </button>
            
            <button className="action-btn" title="Settings">
              <Settings className="action-icon" />
              Settings
            </button>
          </div>
          
          <ThemeSwitcher />
        </div>
      </div>

      {/* Live Data Status */}
      <div className="live-status">
        <div className="status-content">
          <div className="status-indicator">
            <Zap className="status-icon" />
            <span>Live Data Active</span>
          </div>
          <div className="status-metrics">
            <div className="status-metric">
              <Users className="metric-icon" />
              <span>1,234 Active Users</span>
            </div>
            <div className="status-metric">
              <DollarSign className="metric-icon" />
              <span>$45,231 Revenue</span>
            </div>
            <div className="status-metric">
              <TrendingUp className="metric-icon" />
              <span>+12.5% Growth</span>
            </div>
          </div>
        </div>
      </div>

      {/* Widgets Grid */}
      <div className="widgets-container">
        {widgets.map((widget) => (
          <DashboardWidget
            key={widget.id}
            id={widget.id}
            title={widget.title}
            type={widget.type}
            size={widget.size}
            position={widget.position}
            onMove={handleWidgetMove}
            onResize={handleWidgetResize}
            onRemove={handleWidgetRemove}
            onRefresh={handleWidgetRefresh}
            onSettings={handleWidgetSettings}
            isDragging={selectedWidget === widget.id}
          >
            {renderSpecialWidget(widget)}
          </DashboardWidget>
        ))}
      </div>

      {/* Live Dashboard */}
      <div className="live-dashboard-section">
        <LiveDashboard
          onMetricUpdate={(update) => console.log('Metric update:', update)}
          onAlert={(alert) => console.log('Alert:', alert)}
        />
      </div>

      {/* Edit Mode Overlay */}
      {isEditMode && (
        <div className="edit-overlay">
          <div className="edit-controls">
            <h3>Edit Mode</h3>
            <p>Drag widgets to reposition, use resize handles to change size</p>
            <div className="edit-actions">
              <button className="edit-btn primary">Save Layout</button>
              <button className="edit-btn secondary">Reset Layout</button>
              <button 
                className="edit-btn secondary"
                onClick={() => setIsEditMode(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedDashboard;
