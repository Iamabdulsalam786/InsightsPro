import React, { useState, useEffect } from 'react';
import { Settings, X, Save, RotateCcw, Download, Upload, Monitor, Zap, Eye, Keyboard, Volume2, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import useTheme from '../../hooks/useTheme';
import storageService from '../../services/storageService';
import performanceService from '../../services/performanceService';
import accessibilityService from '../../services/accessibilityService';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
  const { user, updateUser } = useAuth();
  const { themeConfig, updateTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('appearance');
  const [settings, setSettings] = useState({
    theme: themeConfig.theme,
    colorScheme: themeConfig.colorScheme,
    fontSize: themeConfig.fontSize,
    compactMode: themeConfig.compactMode,
    animations: themeConfig.animations,
    glassMorphism: themeConfig.glassMorphism
  });
  const [accessibility, setAccessibility] = useState(accessibilityService.getSettings());
  const [performance, setPerformance] = useState(performanceService.getPerformanceReport());

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: <Monitor className="tab-icon" /> },
    { id: 'accessibility', label: 'Accessibility', icon: <Eye className="tab-icon" /> },
    { id: 'performance', label: 'Performance', icon: <Zap className="tab-icon" /> },
    { id: 'keyboard', label: 'Keyboard', icon: <Keyboard className="tab-icon" /> },
    { id: 'data', label: 'Data', icon: <Shield className="tab-icon" /> }
  ];

  useEffect(() => {
    if (isOpen) {
      setPerformance(performanceService.getPerformanceReport());
    }
  }, [isOpen]);

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleAccessibilityChange = (key: string, value: any) => {
    const newAccessibility = { ...accessibility, [key]: value };
    setAccessibility(newAccessibility);
    accessibilityService.updateSettings(newAccessibility);
  };

  const handleSave = () => {
    updateTheme(settings);
    if (user) {
      updateUser({
        preferences: {
          ...user.preferences,
          theme: settings.theme,
          fontSize: settings.fontSize,
          compactMode: settings.compactMode,
          animations: settings.animations,
          glassMorphism: settings.glassMorphism
        }
      });
    }
    onClose();
  };

  const handleReset = () => {
    setSettings({
      theme: 'dark',
      colorScheme: 'blue',
      fontSize: 'medium',
      compactMode: false,
      animations: true,
      glassMorphism: true
    });
    accessibilityService.resetToDefaults();
    setAccessibility(accessibilityService.getSettings());
  };

  const handleExportData = () => {
    const data = storageService.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `insightpro-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = e.target?.result as string;
        if (storageService.importData(data)) {
          alert('Data imported successfully!');
          window.location.reload();
        } else {
          alert('Failed to import data. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const renderAppearanceTab = () => (
    <div className="settings-section">
      <h3 className="section-title">Appearance Settings</h3>
      
      <div className="setting-group">
        <label className="setting-label">Theme</label>
        <select
          value={settings.theme}
          onChange={(e) => handleSettingChange('theme', e.target.value)}
          className="setting-select"
        >
          <option value="dark">Dark</option>
          <option value="light">Light</option>
          <option value="auto">Auto</option>
        </select>
      </div>

      <div className="setting-group">
        <label className="setting-label">Color Scheme</label>
        <div className="color-options">
          {['blue', 'purple', 'green', 'red', 'orange'].map(color => (
            <button
              key={color}
              onClick={() => handleSettingChange('colorScheme', color)}
              className={`color-option ${settings.colorScheme === color ? 'active' : ''}`}
              style={{ '--color': `var(--color-${color})` } as React.CSSProperties}
            >
              <div className="color-preview" />
              <span>{color}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="setting-group">
        <label className="setting-label">Font Size</label>
        <select
          value={settings.fontSize}
          onChange={(e) => handleSettingChange('fontSize', e.target.value)}
          className="setting-select"
        >
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </div>

      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={settings.compactMode}
            onChange={(e) => handleSettingChange('compactMode', e.target.checked)}
          />
          Compact Mode
        </label>
      </div>

      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={settings.animations}
            onChange={(e) => handleSettingChange('animations', e.target.checked)}
          />
          Enable Animations
        </label>
      </div>

      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={settings.glassMorphism}
            onChange={(e) => handleSettingChange('glassMorphism', e.target.checked)}
          />
          Glass Morphism Effects
        </label>
      </div>
    </div>
  );

  const renderAccessibilityTab = () => (
    <div className="settings-section">
      <h3 className="section-title">Accessibility Settings</h3>
      
      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={accessibility.highContrast}
            onChange={(e) => handleAccessibilityChange('highContrast', e.target.checked)}
          />
          High Contrast Mode
        </label>
      </div>

      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={accessibility.largeText}
            onChange={(e) => handleAccessibilityChange('largeText', e.target.checked)}
          />
          Large Text
        </label>
      </div>

      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={accessibility.reducedMotion}
            onChange={(e) => handleAccessibilityChange('reducedMotion', e.target.checked)}
          />
          Reduced Motion
        </label>
      </div>

      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={accessibility.keyboardNavigation}
            onChange={(e) => handleAccessibilityChange('keyboardNavigation', e.target.checked)}
          />
          Enhanced Keyboard Navigation
        </label>
      </div>

      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={accessibility.focusVisible}
            onChange={(e) => handleAccessibilityChange('focusVisible', e.target.checked)}
          />
          Enhanced Focus Indicators
        </label>
      </div>

      <div className="setting-group">
        <label className="setting-label">
          <input
            type="checkbox"
            checked={accessibility.colorBlindSupport}
            onChange={(e) => handleAccessibilityChange('colorBlindSupport', e.target.checked)}
          />
          Color Blind Support
        </label>
      </div>

      <div className="setting-group">
        <label className="setting-label">Font Size (px)</label>
        <input
          type="range"
          min="12"
          max="24"
          value={accessibility.fontSize}
          onChange={(e) => handleAccessibilityChange('fontSize', parseInt(e.target.value))}
          className="setting-range"
        />
        <span className="range-value">{accessibility.fontSize}px</span>
      </div>
    </div>
  );

  const renderPerformanceTab = () => (
    <div className="settings-section">
      <h3 className="section-title">Performance Monitoring</h3>
      
      <div className="performance-score">
        <div className="score-circle">
          <span className="score-value">{performance.score}</span>
          <span className="score-label">Score</span>
        </div>
        <div className="score-details">
          <h4>Performance Metrics</h4>
          <div className="metric-item">
            <span>Load Time:</span>
            <span>{performance.metrics.loadTime?.toFixed(0)}ms</span>
          </div>
          <div className="metric-item">
            <span>Memory Usage:</span>
            <span>{(performance.metrics.memoryUsage / 1024 / 1024).toFixed(1)}MB</span>
          </div>
          <div className="metric-item">
            <span>FPS:</span>
            <span>{performance.metrics.fps}</span>
          </div>
        </div>
      </div>

      {performance.alerts.length > 0 && (
        <div className="performance-alerts">
          <h4>Performance Alerts</h4>
          {performance.alerts.map((alert, index) => (
            <div key={index} className={`alert-item ${alert.type}`}>
              <span className="alert-message">{alert.message}</span>
            </div>
          ))}
        </div>
      )}

      {performance.recommendations.length > 0 && (
        <div className="performance-recommendations">
          <h4>Recommendations</h4>
          <ul>
            {performance.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderKeyboardTab = () => (
    <div className="settings-section">
      <h3 className="section-title">Keyboard Shortcuts</h3>
      
      <div className="shortcuts-list">
        <div className="shortcut-item">
          <span className="shortcut-key">Ctrl + /</span>
          <span className="shortcut-description">Show keyboard shortcuts</span>
        </div>
        <div className="shortcut-item">
          <span className="shortcut-key">Ctrl + K</span>
          <span className="shortcut-description">Open command palette</span>
        </div>
        <div className="shortcut-item">
          <span className="shortcut-key">Ctrl + E</span>
          <span className="shortcut-description">Export data</span>
        </div>
        <div className="shortcut-item">
          <span className="shortcut-key">Ctrl + R</span>
          <span className="shortcut-description">Refresh data</span>
        </div>
        <div className="shortcut-item">
          <span className="shortcut-key">Ctrl + ,</span>
          <span className="shortcut-description">Open settings</span>
        </div>
      </div>
    </div>
  );

  const renderDataTab = () => (
    <div className="settings-section">
      <h3 className="section-title">Data Management</h3>
      
      <div className="data-actions">
        <button onClick={handleExportData} className="data-btn">
          <Download className="btn-icon" />
          Export All Data
        </button>
        
        <label className="data-btn">
          <Upload className="btn-icon" />
          Import Data
          <input
            type="file"
            accept=".json"
            onChange={handleImportData}
            style={{ display: 'none' }}
          />
        </label>
        
        <button
          onClick={() => {
            if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
              storageService.clearAllData();
              window.location.reload();
            }
          }}
          className="data-btn danger"
        >
          <RotateCcw className="btn-icon" />
          Clear All Data
        </button>
      </div>

      <div className="storage-info">
        <h4>Storage Usage</h4>
        <div className="storage-bar">
          <div className="storage-fill" style={{ width: '25%' }} />
        </div>
        <span className="storage-text">2.1MB of 5MB used</span>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="settings-panel-overlay">
      <div className="settings-panel">
        <div className="settings-header">
          <div className="settings-title">
            <Settings className="title-icon" />
            <h2>Settings</h2>
          </div>
          <button onClick={onClose} className="close-btn">
            <X className="close-icon" />
          </button>
        </div>

        <div className="settings-content">
          <div className="settings-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="settings-body">
            {activeTab === 'appearance' && renderAppearanceTab()}
            {activeTab === 'accessibility' && renderAccessibilityTab()}
            {activeTab === 'performance' && renderPerformanceTab()}
            {activeTab === 'keyboard' && renderKeyboardTab()}
            {activeTab === 'data' && renderDataTab()}
          </div>
        </div>

        <div className="settings-footer">
          <button onClick={handleReset} className="settings-btn secondary">
            <RotateCcw className="btn-icon" />
            Reset to Defaults
          </button>
          <button onClick={handleSave} className="settings-btn primary">
            <Save className="btn-icon" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
