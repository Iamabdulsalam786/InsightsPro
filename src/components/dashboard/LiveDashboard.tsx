import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, Activity, AlertTriangle, CheckCircle, Clock, Zap } from 'lucide-react';
import realTimeService, { MetricUpdate, AlertData } from '../../services/realTimeService';

interface LiveDashboardProps {
  onMetricUpdate?: (update: MetricUpdate) => void;
  onAlert?: (alert: AlertData) => void;
}

const LiveDashboard: React.FC<LiveDashboardProps> = ({ onMetricUpdate, onAlert }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [metrics, setMetrics] = useState<Map<string, number>>(new Map());
  const [alerts, setAlerts] = useState<AlertData[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'reconnecting'>('disconnected');

  useEffect(() => {
    // Connect to real-time service
    realTimeService.connect();
    setIsConnected(true);
    setConnectionStatus('connected');

    // Subscribe to events
    const handleMetricUpdate = (update: MetricUpdate) => {
      setMetrics(prev => {
        const newMetrics = new Map(prev);
        newMetrics.set(update.metric, update.value);
        return newMetrics;
      });
      setLastUpdate(new Date());
      onMetricUpdate?.(update);
    };

    const handleAlert = (alert: AlertData) => {
      setAlerts(prev => [alert, ...prev.slice(0, 9)]); // Keep only 10 alerts
      onAlert?.(alert);
    };

    const handleSystemUpdate = (update: any) => {
      console.log('System update:', update);
    };

    const handleConnected = () => {
      setConnectionStatus('connected');
    };

    const handleDisconnected = () => {
      setConnectionStatus('disconnected');
    };

    realTimeService.subscribe('metricUpdate', handleMetricUpdate);
    realTimeService.subscribe('alert', handleAlert);
    realTimeService.subscribe('systemUpdate', handleSystemUpdate);
    realTimeService.subscribe('connected', handleConnected);
    realTimeService.subscribe('disconnected', handleDisconnected);

    return () => {
      realTimeService.unsubscribe('metricUpdate', handleMetricUpdate);
      realTimeService.unsubscribe('alert', handleAlert);
      realTimeService.unsubscribe('systemUpdate', handleSystemUpdate);
      realTimeService.unsubscribe('connected', handleConnected);
      realTimeService.unsubscribe('disconnected', handleDisconnected);
      realTimeService.disconnect();
    };
  }, [onMetricUpdate, onAlert]);

  const getConnectionIcon = () => {
    switch (connectionStatus) {
      case 'connected':
        return <Wifi className="connection-icon connected" />;
      case 'disconnected':
        return <WifiOff className="connection-icon disconnected" />;
      case 'reconnecting':
        return <Activity className="connection-icon reconnecting" />;
      default:
        return <WifiOff className="connection-icon" />;
    }
  };

  const getConnectionText = () => {
    switch (connectionStatus) {
      case 'connected':
        return 'Live Data';
      case 'disconnected':
        return 'Disconnected';
      case 'reconnecting':
        return 'Reconnecting...';
      default:
        return 'Offline';
    }
  };

  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="alert-icon critical" />;
      case 'error':
        return <AlertTriangle className="alert-icon error" />;
      case 'warning':
        return <AlertTriangle className="alert-icon warning" />;
      case 'info':
        return <CheckCircle className="alert-icon info" />;
      default:
        return <Activity className="alert-icon" />;
    }
  };

  const formatMetricValue = (value: number, metric: string) => {
    if (metric === 'conversion' || metric === 'satisfaction') {
      return value.toFixed(1);
    }
    return value.toLocaleString();
  };

  const getMetricLabel = (metric: string) => {
    const labels: Record<string, string> = {
      sales: 'Sales',
      revenue: 'Revenue',
      customers: 'Customers',
      conversion: 'Conversion %',
      satisfaction: 'Satisfaction'
    };
    return labels[metric] || metric;
  };

  return (
    <div className="live-dashboard">
      {/* Connection Status */}
      <div className="connection-status">
        <div className="status-indicator">
          {getConnectionIcon()}
          <span className="status-text">{getConnectionText()}</span>
        </div>
        <div className="last-update">
          <Clock className="update-icon" />
          <span>Last update: {lastUpdate.toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Live Metrics */}
      <div className="live-metrics">
        <h3 className="metrics-title">
          <Zap className="title-icon" />
          Live Metrics
        </h3>
        <div className="metrics-grid">
          {Array.from(metrics.entries()).map(([metric, value]) => (
            <div key={metric} className="metric-card">
              <div className="metric-header">
                <span className="metric-label">{getMetricLabel(metric)}</span>
                <div className="metric-indicator">
                  <div className="pulse-dot"></div>
                </div>
              </div>
              <div className="metric-value">
                {formatMetricValue(value, metric)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Alerts */}
      {alerts.length > 0 && (
        <div className="live-alerts">
          <h3 className="alerts-title">
            <AlertTriangle className="title-icon" />
            Recent Alerts
          </h3>
          <div className="alerts-list">
            {alerts.slice(0, 5).map((alert, index) => (
              <div key={index} className={`alert-item ${alert.severity}`}>
                <div className="alert-icon-container">
                  {getAlertIcon(alert.severity)}
                </div>
                <div className="alert-content">
                  <div className="alert-header">
                    <span className="alert-type">{alert.type}</span>
                    <span className="alert-severity">{alert.severity}</span>
                  </div>
                  <p className="alert-message">{alert.message}</p>
                  {alert.action && (
                    <button className="alert-action">
                      {alert.action}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Connection Controls */}
      <div className="connection-controls">
        <button
          onClick={() => {
            if (isConnected) {
              realTimeService.disconnect();
              setIsConnected(false);
            } else {
              realTimeService.connect();
              setIsConnected(true);
            }
          }}
          className={`connection-btn ${isConnected ? 'disconnect' : 'connect'}`}
        >
          {isConnected ? 'Disconnect' : 'Connect'}
        </button>
        
        <button
          onClick={() => realTimeService.simulateConnectionLoss()}
          className="test-btn"
        >
          Test Connection
        </button>
      </div>
    </div>
  );
};

export default LiveDashboard;
