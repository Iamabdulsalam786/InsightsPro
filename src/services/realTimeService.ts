import { EventEmitter } from 'events';

export interface RealTimeData {
  id: string;
  type: 'metric' | 'alert' | 'update';
  timestamp: Date;
  data: any;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface MetricUpdate {
  metric: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
}

export interface AlertData {
  type: 'threshold' | 'anomaly' | 'system';
  message: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  action?: string;
}

class RealTimeService extends EventEmitter {
  private isConnected = false;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private intervalId: NodeJS.Timeout | null = null;
  private metrics: Map<string, number> = new Map();
  private thresholds: Map<string, { min: number; max: number }> = new Map();

  constructor() {
    super();
    this.setupThresholds();
  }

  private setupThresholds() {
    this.thresholds.set('sales', { min: 1000, max: 50000 });
    this.thresholds.set('revenue', { min: 2000, max: 100000 });
    this.thresholds.set('customers', { min: 100, max: 10000 });
    this.thresholds.set('conversion', { min: 1, max: 10 });
  }

  public connect(): void {
    if (this.isConnected) return;

    this.isConnected = true;
    this.reconnectAttempts = 0;
    this.startDataStream();
    this.emit('connected');
  }

  public disconnect(): void {
    this.isConnected = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.emit('disconnected');
  }

  private startDataStream(): void {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      this.generateRealTimeData();
    }, 2000); // Update every 2 seconds
  }

  private generateRealTimeData(): void {
    if (!this.isConnected) return;

    // Generate metric updates
    this.generateMetricUpdates();
    
    // Generate alerts
    this.generateAlerts();
    
    // Generate system updates
    this.generateSystemUpdates();
  }

  private generateMetricUpdates(): void {
    const metrics = ['sales', 'revenue', 'customers', 'conversion', 'satisfaction'];
    
    metrics.forEach(metric => {
      const currentValue = this.metrics.get(metric) || this.getRandomValue(metric);
      const change = this.getRandomChange();
      const newValue = Math.max(0, currentValue + change);
      
      this.metrics.set(metric, newValue);
      
      const update: MetricUpdate = {
        metric,
        value: newValue,
        change,
        trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable'
      };

      this.emit('metricUpdate', update);
    });
  }

  private generateAlerts(): void {
    // 10% chance of generating an alert
    if (Math.random() > 0.1) return;

    const alertTypes: AlertData[] = [
      {
        type: 'threshold',
        message: 'Sales target exceeded by 15%',
        severity: 'info'
      },
      {
        type: 'anomaly',
        message: 'Unusual spike in conversion rate detected',
        severity: 'warning'
      },
      {
        type: 'system',
        message: 'Database connection restored',
        severity: 'info'
      },
      {
        type: 'threshold',
        message: 'Revenue below minimum threshold',
        severity: 'error'
      },
      {
        type: 'anomaly',
        message: 'Customer satisfaction dropped significantly',
        severity: 'critical',
        action: 'Review customer feedback'
      }
    ];

    const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
    this.emit('alert', alert);
  }

  private generateSystemUpdates(): void {
    // 5% chance of generating a system update
    if (Math.random() > 0.05) return;

    const updates = [
      'Data synchronization completed',
      'Cache refreshed successfully',
      'New data batch processed',
      'Performance optimization applied',
      'Security scan completed'
    ];

    const update = updates[Math.floor(Math.random() * updates.length)];
    this.emit('systemUpdate', {
      message: update,
      timestamp: new Date()
    });
  }

  private getRandomValue(metric: string): number {
    const ranges: Record<string, [number, number]> = {
      sales: [1000, 50000],
      revenue: [2000, 100000],
      customers: [100, 10000],
      conversion: [1, 10],
      satisfaction: [1, 5]
    };

    const [min, max] = ranges[metric] || [0, 100];
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private getRandomChange(): number {
    // Generate change between -10% and +10%
    const changePercent = (Math.random() - 0.5) * 0.2;
    return changePercent;
  }

  public subscribe(event: string, callback: (data: any) => void): void {
    this.on(event, callback);
  }

  public unsubscribe(event: string, callback: (data: any) => void): void {
    this.off(event, callback);
  }

  public getCurrentMetrics(): Map<string, number> {
    return new Map(this.metrics);
  }

  public setThreshold(metric: string, min: number, max: number): void {
    this.thresholds.set(metric, { min, max });
  }

  public getThresholds(): Map<string, { min: number; max: number }> {
    return new Map(this.thresholds);
  }

  public simulateConnectionLoss(): void {
    this.disconnect();
    setTimeout(() => {
      this.connect();
    }, 5000);
  }

  public getConnectionStatus(): boolean {
    return this.isConnected;
  }
}

// Create singleton instance
const realTimeService = new RealTimeService();

export default realTimeService;
