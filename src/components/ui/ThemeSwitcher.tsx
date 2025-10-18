import React, { useState } from 'react';
import { Palette, Sun, Moon, Monitor, Settings, Type, Zap, Eye, EyeOff } from 'lucide-react';
import useTheme from '../../hooks/useTheme';

const ThemeSwitcher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    themeConfig,
    toggleTheme,
    toggleColorScheme,
    toggleCompactMode,
    toggleAnimations,
    toggleGlassMorphism,
    updateTheme
  } = useTheme();

  const themeOptions = [
    { value: 'dark', label: 'Dark', icon: <Moon className="option-icon" /> },
    { value: 'light', label: 'Light', icon: <Sun className="option-icon" /> },
    { value: 'auto', label: 'Auto', icon: <Monitor className="option-icon" /> }
  ];

  const colorOptions = [
    { value: 'blue', label: 'Blue', color: '#6366f1' },
    { value: 'purple', label: 'Purple', color: '#8b5cf6' },
    { value: 'green', label: 'Green', color: '#10b981' },
    { value: 'red', label: 'Red', color: '#ef4444' },
    { value: 'orange', label: 'Orange', color: '#f59e0b' }
  ];

  const fontSizeOptions = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' }
  ];

  return (
    <div className="theme-switcher">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="theme-toggle-btn"
        title="Theme Settings"
      >
        <Palette className="theme-icon" />
      </button>

      {isOpen && (
        <div className="theme-panel">
          <div className="theme-header">
            <h3 className="theme-title">Theme Settings</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="close-btn"
            >
              ×
            </button>
          </div>

          <div className="theme-sections">
            {/* Theme Mode */}
            <div className="theme-section">
              <h4 className="section-title">Theme Mode</h4>
              <div className="theme-options">
                {themeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateTheme({ theme: option.value as any })}
                    className={`theme-option ${themeConfig.theme === option.value ? 'active' : ''}`}
                  >
                    {option.icon}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Scheme */}
            <div className="theme-section">
              <h4 className="section-title">Color Scheme</h4>
              <div className="color-options">
                {colorOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateTheme({ colorScheme: option.value as any })}
                    className={`color-option ${themeConfig.colorScheme === option.value ? 'active' : ''}`}
                    style={{ '--option-color': option.color } as React.CSSProperties}
                  >
                    <div className="color-preview" style={{ backgroundColor: option.color }} />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div className="theme-section">
              <h4 className="section-title">Font Size</h4>
              <div className="font-size-options">
                {fontSizeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateTheme({ fontSize: option.value as any })}
                    className={`font-option ${themeConfig.fontSize === option.value ? 'active' : ''}`}
                  >
                    <Type className="option-icon" />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="theme-section">
              <h4 className="section-title">Advanced</h4>
              <div className="advanced-options">
                <button
                  onClick={toggleCompactMode}
                  className={`advanced-option ${themeConfig.compactMode ? 'active' : ''}`}
                >
                  <Settings className="option-icon" />
                  <span>Compact Mode</span>
                </button>
                
                <button
                  onClick={toggleAnimations}
                  className={`advanced-option ${themeConfig.animations ? 'active' : ''}`}
                >
                  <Zap className="option-icon" />
                  <span>Animations</span>
                </button>
                
                <button
                  onClick={toggleGlassMorphism}
                  className={`advanced-option ${themeConfig.glassMorphism ? 'active' : ''}`}
                >
                  {themeConfig.glassMorphism ? <Eye className="option-icon" /> : <EyeOff className="option-icon" />}
                  <span>Glass Effects</span>
                </button>
              </div>
            </div>
          </div>

          <div className="theme-footer">
            <button
              onClick={() => {
                updateTheme({
                  theme: 'dark',
                  colorScheme: 'blue',
                  fontSize: 'medium',
                  compactMode: false,
                  animations: true,
                  glassMorphism: true
                });
              }}
              className="reset-btn"
            >
              Reset to Default
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
