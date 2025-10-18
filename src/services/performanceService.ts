export interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  memoryUsage: number;
  fps: number;
  networkLatency: number;
  errorCount: number;
  timestamp: Date;
}

export interface PerformanceAlert {
  id: string;
  type: 'warning' | 'error' | 'critical';
  message: string;
  metric: string;
  value: number;
  threshold: number;
  timestamp: Date;
  resolved: boolean;
}

class PerformanceService {
  private metrics: PerformanceMetrics[] = [];
  private alerts: PerformanceAlert[] = [];
  private observers: Array<(metrics: PerformanceMetrics) => void> = [];
  private alertThresholds = {
    loadTime: 3000, // 3 seconds
    renderTime: 100, // 100ms
    memoryUsage: 100 * 1024 * 1024, // 100MB
    fps: 30, // 30 FPS
    networkLatency: 1000, // 1 second
    errorCount: 5 // 5 errors
  };

  constructor() {
    this.initializeMonitoring();
  }

  private initializeMonitoring(): void {
    // Monitor page load time
    window.addEventListener('load', () => {
      const loadTime = performance.now();
      this.recordMetric('loadTime', loadTime);
    });

    // Monitor memory usage
    this.monitorMemoryUsage();

    // Monitor FPS
    this.monitorFPS();

    // Monitor network performance
    this.monitorNetworkPerformance();

    // Monitor errors
    this.monitorErrors();
  }

  private monitorMemoryUsage(): void {
    if ('memory' in performance) {
      setInterval(() => {
        const memory = (performance as any).memory;
        const used = memory.usedJSHeapSize;
        this.recordMetric('memoryUsage', used);
      }, 5000);
    }
  }

  private monitorFPS(): void {
    let lastTime = performance.now();
    let frameCount = 0;

    const measureFPS = () => {
      const currentTime = performance.now();
      frameCount++;

      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        this.recordMetric('fps', fps);
        
        frameCount = 0;
        lastTime = currentTime;
      }

      requestAnimationFrame(measureFPS);
    };

    requestAnimationFrame(measureFPS);
  }

  private monitorNetworkPerformance(): void {
    // Monitor fetch requests
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      const start = performance.now();
      try {
        const response = await originalFetch(...args);
        const end = performance.now();
        this.recordMetric('networkLatency', end - start);
        return response;
      } catch (error) {
        const end = performance.now();
        this.recordMetric('networkLatency', end - start);
        throw error;
      }
    };
  }

  private monitorErrors(): void {
    let errorCount = 0;

    window.addEventListener('error', () => {
      errorCount++;
      this.recordMetric('errorCount', errorCount);
    });

    window.addEventListener('unhandledrejection', () => {
      errorCount++;
      this.recordMetric('errorCount', errorCount);
    });
  }

  public recordMetric(metric: keyof PerformanceMetrics, value: number): void {
    const metrics: PerformanceMetrics = {
      loadTime: metric === 'loadTime' ? value : this.getLatestMetric('loadTime'),
      renderTime: metric === 'renderTime' ? value : this.getLatestMetric('renderTime'),
      memoryUsage: metric === 'memoryUsage' ? value : this.getLatestMetric('memoryUsage'),
      fps: metric === 'fps' ? value : this.getLatestMetric('fps'),
      networkLatency: metric === 'networkLatency' ? value : this.getLatestMetric('networkLatency'),
      errorCount: metric === 'errorCount' ? value : this.getLatestMetric('errorCount'),
      timestamp: new Date()
    };

    this.metrics.push(metrics);
    
    // Keep only last 100 metrics
    if (this.metrics.length > 100) {
      this.metrics = this.metrics.slice(-100);
    }

    // Check for alerts
    this.checkAlerts(metric, value);

    // Notify observers
    this.observers.forEach(observer => observer(metrics));
  }

  private getLatestMetric(metric: keyof PerformanceMetrics): number {
    const latest = this.metrics[this.metrics.length - 1];
    return latest ? latest[metric] : 0;
  }

  private checkAlerts(metric: string, value: number): void {
    const threshold = this.alertThresholds[metric as keyof typeof this.alertThresholds];
    if (!threshold) return;

    let alertType: 'warning' | 'error' | 'critical' = 'warning';
    if (value > threshold * 2) {
      alertType = 'critical';
    } else if (value > threshold * 1.5) {
      alertType = 'error';
    }

    if (value > threshold) {
      const alert: PerformanceAlert = {
        id: Date.now().toString(),
        type: alertType,
        message: `${metric} exceeded threshold: ${value} > ${threshold}`,
        metric,
        value,
        threshold,
        timestamp: new Date(),
        resolved: false
      };

      this.alerts.push(alert);
      this.notifyAlert(alert);
    }
  }

  private notifyAlert(alert: PerformanceAlert): void {
    // Emit custom event for alert
    window.dispatchEvent(new CustomEvent('performanceAlert', { detail: alert }));
  }

  public subscribe(callback: (metrics: PerformanceMetrics) => void): () => void {
    this.observers.push(callback);
    return () => {
      const index = this.observers.indexOf(callback);
      if (index > -1) {
        this.observers.splice(index, 1);
      }
    };
  }

  public getMetrics(): PerformanceMetrics[] {
    return [...this.metrics];
  }

  public getLatestMetrics(): PerformanceMetrics | null {
    return this.metrics[this.metrics.length - 1] || null;
  }

  public getAlerts(): PerformanceAlert[] {
    return [...this.alerts];
  }

  public getUnresolvedAlerts(): PerformanceAlert[] {
    return this.alerts.filter(alert => !alert.resolved);
  }

  public resolveAlert(alertId: string): void {
    const alert = this.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.resolved = true;
    }
  }

  public clearAlerts(): void {
    this.alerts = [];
  }

  public getPerformanceScore(): number {
    const latest = this.getLatestMetrics();
    if (!latest) return 100;

    let score = 100;

    // Deduct points for poor performance
    if (latest.loadTime > this.alertThresholds.loadTime) {
      score -= Math.min(30, (latest.loadTime - this.alertThresholds.loadTime) / 100);
    }

    if (latest.renderTime > this.alertThresholds.renderTime) {
      score -= Math.min(20, (latest.renderTime - this.alertThresholds.renderTime) / 10);
    }

    if (latest.memoryUsage > this.alertThresholds.memoryUsage) {
      score -= Math.min(20, (latest.memoryUsage - this.alertThresholds.memoryUsage) / (1024 * 1024 * 10));
    }

    if (latest.fps < this.alertThresholds.fps) {
      score -= Math.min(20, (this.alertThresholds.fps - latest.fps) / 2);
    }

    if (latest.networkLatency > this.alertThresholds.networkLatency) {
      score -= Math.min(10, (latest.networkLatency - this.alertThresholds.networkLatency) / 100);
    }

    if (latest.errorCount > this.alertThresholds.errorCount) {
      score -= Math.min(20, (latest.errorCount - this.alertThresholds.errorCount) * 4);
    }

    return Math.max(0, Math.round(score));
  }

  public getPerformanceReport(): {
    score: number;
    metrics: PerformanceMetrics;
    alerts: PerformanceAlert[];
    recommendations: string[];
  } {
    const latest = this.getLatestMetrics();
    const score = this.getPerformanceScore();
    const alerts = this.getUnresolvedAlerts();
    const recommendations: string[] = [];

    if (latest) {
      if (latest.loadTime > this.alertThresholds.loadTime) {
        recommendations.push('Consider optimizing initial page load time');
      }

      if (latest.renderTime > this.alertThresholds.renderTime) {
        recommendations.push('Optimize component rendering performance');
      }

      if (latest.memoryUsage > this.alertThresholds.memoryUsage) {
        recommendations.push('Check for memory leaks and optimize memory usage');
      }

      if (latest.fps < this.alertThresholds.fps) {
        recommendations.push('Optimize animations and reduce visual complexity');
      }

      if (latest.networkLatency > this.alertThresholds.networkLatency) {
        recommendations.push('Optimize network requests and consider caching');
      }

      if (latest.errorCount > this.alertThresholds.errorCount) {
        recommendations.push('Review and fix JavaScript errors');
      }
    }

    return {
      score,
      metrics: latest || {} as PerformanceMetrics,
      alerts,
      recommendations
    };
  }

  public setThreshold(metric: keyof PerformanceMetrics, threshold: number): void {
    this.alertThresholds[metric] = threshold;
  }

  public getThresholds(): typeof this.alertThresholds {
    return { ...this.alertThresholds };
  }
}

// Create singleton instance
const performanceService = new PerformanceService();

export default performanceService;
