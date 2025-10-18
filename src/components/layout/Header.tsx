import React, { useState } from 'react';
import { Menu, X, Bell, Search, User, Settings, LogOut, ChevronDown, Zap, TrendingUp } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
  onAuthClick?: () => void;
  onSettingsClick?: () => void;
  onViewChange?: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle, isMenuOpen, onAuthClick, onSettingsClick, onViewChange }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [notifications] = useState(3);

  return (
    <header className="modern-header">
      <div className="header-wrapper">
        <div className="header-content">
          {/* Left Section - Logo & Menu Toggle */}
          <div className="header-left">
            {/* Mobile Menu Button */}
            <button
              onClick={onMenuToggle}
              className="mobile-menu-button"
              aria-label="Toggle menu"
            >
              <div className="menu-icon-wrapper">
                {isMenuOpen ? (
                  <X className="menu-icon" />
                ) : (
                  <Menu className="menu-icon" />
                )}
              </div>
            </button>

            {/* Logo */}
            <div className="logo-section">
              <div className="logo-container">
                <div className="logo-icon">
                  <Zap className="logo-symbol" />
                </div>
                <div className="logo-text">
                  <h1 className="logo-title">InsightPro</h1>
                  <p className="logo-subtitle">Analytics Dashboard</p>
                </div>
              </div>
            </div>
          </div>

          {/* Center Section - Search (Desktop) */}
          <div className="search-section">
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search analytics, reports, insights..."
                className="search-input"
              />
            </div>
          </div>

          {/* Right Section - Notifications & Profile */}
          <div className="header-right">
            {/* Notifications */}
            <div className="notification-wrapper">
              <button className="notification-button">
                <Bell className="notification-icon" />
                {notifications > 0 && (
                  <span className="notification-badge">
                    {notifications}
                  </span>
                )}
              </button>
            </div>

            {/* Settings Button */}
            <button 
              onClick={onSettingsClick}
              className="settings-button"
              title="Settings"
            >
              <Settings className="settings-icon" />
            </button>

            {/* Profile Dropdown */}
            <div className="profile-wrapper">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="profile-button"
              >
                <div className="profile-avatar">
                  <User className="avatar-icon" />
                </div>
                <div className="profile-info">
                  <p className="profile-name">John Doe</p>
                  <p className="profile-role">Administrator</p>
                </div>
                <ChevronDown className={`profile-chevron ${isProfileOpen ? 'rotated' : ''}`} />
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div className="profile-dropdown">
                  <div className="dropdown-header">
                    <p className="dropdown-name">John Doe</p>
                    <p className="dropdown-email">john.doe@insightpro.com</p>
                  </div>
                  <div className="dropdown-menu">
                    <a href="#" className="dropdown-item">
                      <User className="item-icon" />
                      <span>Profile Settings</span>
                    </a>
                    <a href="#" className="dropdown-item">
                      <Settings className="item-icon" />
                      <span>Preferences</span>
                    </a>
                    <a href="#" className="dropdown-item">
                      <Bell className="item-icon" />
                      <span>Notifications</span>
                    </a>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item logout">
                      <LogOut className="item-icon" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="mobile-search-section">
        <div className="mobile-search-container">
          <Search className="mobile-search-icon" />
          <input
            type="text"
            placeholder="Search analytics, reports, insights..."
            className="mobile-search-input"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;