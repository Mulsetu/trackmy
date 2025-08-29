// Mobile Performance Monitoring Utilities

interface PerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
}

class MobilePerformanceMonitor {
  private metrics: Partial<PerformanceMetrics> = {};
  private observers: PerformanceObserver[] = [];

  constructor() {
    this.initObservers();
  }

  private initObservers() {
    // First Contentful Paint
    if ('PerformanceObserver' in window) {
      try {
        const fcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const fcpEntry = entries.find(entry => entry.name === 'first-contentful-paint');
          if (fcpEntry) {
            this.metrics.fcp = fcpEntry.startTime;
            this.logMetric('FCP', fcpEntry.startTime);
          }
        });
        fcpObserver.observe({ entryTypes: ['paint'] });
        this.observers.push(fcpObserver);
      } catch (e) {
        console.warn('FCP observer failed:', e);
      }

      // Largest Contentful Paint
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          if (lastEntry) {
            this.metrics.lcp = lastEntry.startTime;
            this.logMetric('LCP', lastEntry.startTime);
          }
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        this.observers.push(lcpObserver);
      } catch (e) {
        console.warn('LCP observer failed:', e);
      }

      // First Input Delay
      try {
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            if (entry.entryType === 'first-input') {
              this.metrics.fid = entry.processingStart - entry.startTime;
              this.logMetric('FID', this.metrics.fid);
            }
          });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });
        this.observers.push(fidObserver);
      } catch (e) {
        console.warn('FID observer failed:', e);
      }

      // Cumulative Layout Shift
      try {
        const clsObserver = new PerformanceObserver((list) => {
          let clsValue = 0;
          const entries = list.getEntries();
          entries.forEach(entry => {
            if (!entry.hadRecentInput) {
              clsValue += (entry as any).value;
            }
          });
          this.metrics.cls = clsValue;
          this.logMetric('CLS', clsValue);
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
        this.observers.push(clsObserver);
      } catch (e) {
        console.warn('CLS observer failed:', e);
      }
    }

    // Time to First Byte
    this.measureTTFB();
  }

  private measureTTFB() {
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        this.metrics.ttfb = navigation.responseStart - navigation.requestStart;
        this.logMetric('TTFB', this.metrics.ttfb);
      }
    }
  }

  private logMetric(name: string, value: number) {
    console.log(`📊 ${name}: ${value.toFixed(2)}ms`);
    
    // Send to analytics if available
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'performance_metric', {
        metric_name: name,
        metric_value: value,
        page_location: window.location.href
      });
    }
  }

  public getMetrics(): Partial<PerformanceMetrics> {
    return { ...this.metrics };
  }

  public getScore(): number {
    let score = 100;
    
    // FCP scoring (0-25 points)
    if (this.metrics.fcp) {
      if (this.metrics.fcp < 1800) score -= 0;
      else if (this.metrics.fcp < 3000) score -= 10;
      else score -= 25;
    }

    // LCP scoring (0-25 points)
    if (this.metrics.lcp) {
      if (this.metrics.lcp < 2500) score -= 0;
      else if (this.metrics.lcp < 4000) score -= 10;
      else score -= 25;
    }

    // FID scoring (0-25 points)
    if (this.metrics.fid) {
      if (this.metrics.fid < 100) score -= 0;
      else if (this.metrics.fid < 300) score -= 10;
      else score -= 25;
    }

    // CLS scoring (0-25 points)
    if (this.metrics.cls) {
      if (this.metrics.cls < 0.1) score -= 0;
      else if (this.metrics.cls < 0.25) score -= 10;
      else score -= 25;
    }

    return Math.max(0, score);
  }

  public disconnect() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }
}

// Network monitoring
export const monitorNetwork = () => {
  if ('connection' in navigator) {
    const connection = (navigator as any).connection;
    
    const updateNetworkInfo = () => {
      const info = {
        effectiveType: connection.effectiveType,
        downlink: connection.downlink,
        rtt: connection.rtt,
        saveData: connection.saveData
      };
      
      console.log('🌐 Network Info:', info);
      
      // Adjust app behavior based on network
      if (info.effectiveType === 'slow-2g' || info.effectiveType === '2g') {
        document.body.classList.add('slow-network');
      } else {
        document.body.classList.remove('slow-network');
      }
    };

    connection.addEventListener('change', updateNetworkInfo);
    updateNetworkInfo();
  }
};

// Memory monitoring
export const monitorMemory = () => {
  if ('memory' in performance) {
    const memory = (performance as any).memory;
    
    const logMemoryUsage = () => {
      const used = Math.round(memory.usedJSHeapSize / 1048576);
      const total = Math.round(memory.totalJSHeapSize / 1048576);
      const limit = Math.round(memory.jsHeapSizeLimit / 1048576);
      
      console.log(`💾 Memory: ${used}MB / ${total}MB (${limit}MB limit)`);
      
      // Warn if memory usage is high
      if (used / limit > 0.8) {
        console.warn('⚠️ High memory usage detected');
      }
    };

    setInterval(logMemoryUsage, 30000); // Log every 30 seconds
    logMemoryUsage();
  }
};

// Battery monitoring
export const monitorBattery = () => {
  if ('getBattery' in navigator) {
    (navigator as any).getBattery().then((battery: any) => {
      const updateBatteryInfo = () => {
        const level = Math.round(battery.level * 100);
        const charging = battery.charging;
        
        console.log(`🔋 Battery: ${level}% ${charging ? '(charging)' : ''}`);
        
        // Adjust app behavior for low battery
        if (level < 20 && !charging) {
          document.body.classList.add('low-battery');
        } else {
          document.body.classList.remove('low-battery');
        }
      };

      battery.addEventListener('levelchange', updateBatteryInfo);
      battery.addEventListener('chargingchange', updateBatteryInfo);
      updateBatteryInfo();
    });
  }
};

// Initialize performance monitoring
export const initPerformanceMonitoring = () => {
  const monitor = new MobilePerformanceMonitor();
  
  // Monitor network, memory, and battery
  monitorNetwork();
  monitorMemory();
  monitorBattery();
  
  // Log performance score after page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      const score = monitor.getScore();
      console.log(`📈 Performance Score: ${score}/100`);
      
      if (score < 50) {
        console.warn('⚠️ Low performance score detected');
      }
    }, 2000);
  });
  
  return monitor;
};

export default MobilePerformanceMonitor;
