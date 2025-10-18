export interface DashboardLayout {
  id: string;
  name: string;
  widgets: Array<{
    id: string;
    type: string;
    position: { x: number; y: number };
    size: 'small' | 'medium' | 'large';
    config: any;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  theme: string;
  colorScheme: string;
  fontSize: string;
  compactMode: boolean;
  animations: boolean;
  glassMorphism: boolean;
  notifications: boolean;
  autoRefresh: boolean;
  refreshInterval: number;
}

export interface DashboardSettings {
  layout: DashboardLayout;
  preferences: UserPreferences;
  filters: any;
  bookmarks: string[];
}

class StorageService {
  private readonly STORAGE_KEYS = {
    USER_PREFERENCES: 'insightpro-preferences',
    DASHBOARD_LAYOUT: 'insightpro-layout',
    DASHBOARD_SETTINGS: 'insightpro-settings',
    FILTERS: 'insightpro-filters',
    BOOKMARKS: 'insightpro-bookmarks',
    RECENT_ACTIONS: 'insightpro-recent-actions'
  };

  // User Preferences
  saveUserPreferences(preferences: Partial<UserPreferences>): void {
    try {
      const existing = this.getUserPreferences();
      const updated = { ...existing, ...preferences };
      localStorage.setItem(this.STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save user preferences:', error);
    }
  }

  getUserPreferences(): UserPreferences {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEYS.USER_PREFERENCES);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load user preferences:', error);
    }
    
    return {
      theme: 'dark',
      colorScheme: 'blue',
      fontSize: 'medium',
      compactMode: false,
      animations: true,
      glassMorphism: true,
      notifications: true,
      autoRefresh: true,
      refreshInterval: 30000
    };
  }

  // Dashboard Layout
  saveDashboardLayout(layout: DashboardLayout): void {
    try {
      const layouts = this.getAllDashboardLayouts();
      const existingIndex = layouts.findIndex(l => l.id === layout.id);
      
      if (existingIndex >= 0) {
        layouts[existingIndex] = { ...layout, updatedAt: new Date() };
      } else {
        layouts.push(layout);
      }
      
      localStorage.setItem(this.STORAGE_KEYS.DASHBOARD_LAYOUT, JSON.stringify(layouts));
    } catch (error) {
      console.error('Failed to save dashboard layout:', error);
    }
  }

  getAllDashboardLayouts(): DashboardLayout[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEYS.DASHBOARD_LAYOUT);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load dashboard layouts:', error);
    }
    
    return [];
  }

  getDashboardLayout(id: string): DashboardLayout | null {
    const layouts = this.getAllDashboardLayouts();
    return layouts.find(layout => layout.id === id) || null;
  }

  deleteDashboardLayout(id: string): void {
    try {
      const layouts = this.getAllDashboardLayouts();
      const filtered = layouts.filter(layout => layout.id !== id);
      localStorage.setItem(this.STORAGE_KEYS.DASHBOARD_LAYOUT, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete dashboard layout:', error);
    }
  }

  // Dashboard Settings
  saveDashboardSettings(settings: Partial<DashboardSettings>): void {
    try {
      const existing = this.getDashboardSettings();
      const updated = { ...existing, ...settings };
      localStorage.setItem(this.STORAGE_KEYS.DASHBOARD_SETTINGS, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save dashboard settings:', error);
    }
  }

  getDashboardSettings(): DashboardSettings {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEYS.DASHBOARD_SETTINGS);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load dashboard settings:', error);
    }
    
    return {
      layout: {
        id: 'default',
        name: 'Default Layout',
        widgets: [],
        createdAt: new Date(),
        updatedAt: new Date()
      },
      preferences: this.getUserPreferences(),
      filters: {},
      bookmarks: []
    };
  }

  // Filters
  saveFilters(filters: any): void {
    try {
      localStorage.setItem(this.STORAGE_KEYS.FILTERS, JSON.stringify(filters));
    } catch (error) {
      console.error('Failed to save filters:', error);
    }
  }

  getFilters(): any {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEYS.FILTERS);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load filters:', error);
    }
    
    return {};
  }

  // Bookmarks
  addBookmark(url: string, title: string): void {
    try {
      const bookmarks = this.getBookmarks();
      const newBookmark = { url, title, createdAt: new Date() };
      bookmarks.unshift(newBookmark);
      
      // Keep only last 50 bookmarks
      const limited = bookmarks.slice(0, 50);
      localStorage.setItem(this.STORAGE_KEYS.BOOKMARKS, JSON.stringify(limited));
    } catch (error) {
      console.error('Failed to add bookmark:', error);
    }
  }

  getBookmarks(): Array<{ url: string; title: string; createdAt: Date }> {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEYS.BOOKMARKS);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
    }
    
    return [];
  }

  removeBookmark(url: string): void {
    try {
      const bookmarks = this.getBookmarks();
      const filtered = bookmarks.filter(bookmark => bookmark.url !== url);
      localStorage.setItem(this.STORAGE_KEYS.BOOKMARKS, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to remove bookmark:', error);
    }
  }

  // Recent Actions
  addRecentAction(action: string, details?: any): void {
    try {
      const actions = this.getRecentActions();
      const newAction = {
        action,
        details,
        timestamp: new Date()
      };
      actions.unshift(newAction);
      
      // Keep only last 100 actions
      const limited = actions.slice(0, 100);
      localStorage.setItem(this.STORAGE_KEYS.RECENT_ACTIONS, JSON.stringify(limited));
    } catch (error) {
      console.error('Failed to add recent action:', error);
    }
  }

  getRecentActions(): Array<{ action: string; details?: any; timestamp: Date }> {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEYS.RECENT_ACTIONS);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load recent actions:', error);
    }
    
    return [];
  }

  // Export/Import
  exportData(): string {
    try {
      const data = {
        preferences: this.getUserPreferences(),
        layouts: this.getAllDashboardLayouts(),
        settings: this.getDashboardSettings(),
        filters: this.getFilters(),
        bookmarks: this.getBookmarks(),
        recentActions: this.getRecentActions(),
        exportedAt: new Date()
      };
      
      return JSON.stringify(data, null, 2);
    } catch (error) {
      console.error('Failed to export data:', error);
      return '';
    }
  }

  importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.preferences) {
        this.saveUserPreferences(data.preferences);
      }
      
      if (data.layouts) {
        localStorage.setItem(this.STORAGE_KEYS.DASHBOARD_LAYOUT, JSON.stringify(data.layouts));
      }
      
      if (data.settings) {
        this.saveDashboardSettings(data.settings);
      }
      
      if (data.filters) {
        this.saveFilters(data.filters);
      }
      
      if (data.bookmarks) {
        localStorage.setItem(this.STORAGE_KEYS.BOOKMARKS, JSON.stringify(data.bookmarks));
      }
      
      if (data.recentActions) {
        localStorage.setItem(this.STORAGE_KEYS.RECENT_ACTIONS, JSON.stringify(data.recentActions));
      }
      
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }

  // Clear all data
  clearAllData(): void {
    try {
      Object.values(this.STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Failed to clear data:', error);
    }
  }

  // Get storage usage
  getStorageUsage(): { used: number; total: number; percentage: number } {
    try {
      let used = 0;
      Object.values(this.STORAGE_KEYS).forEach(key => {
        const item = localStorage.getItem(key);
        if (item) {
          used += item.length;
        }
      });
      
      // Estimate total available storage (5MB is typical for localStorage)
      const total = 5 * 1024 * 1024; // 5MB in bytes
      const percentage = (used / total) * 100;
      
      return { used, total, percentage };
    } catch (error) {
      console.error('Failed to get storage usage:', error);
      return { used: 0, total: 0, percentage: 0 };
    }
  }
}

// Create singleton instance
const storageService = new StorageService();

export default storageService;
