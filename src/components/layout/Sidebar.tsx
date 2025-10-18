import React from 'react';
import { X, Home, TrendingUp, DollarSign, Package, Settings, LogOut, User, BarChart3, PieChart, Activity, Zap } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onViewChange?: (view: string) => void;
  currentView?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onViewChange, currentView }) => {
  const navigationItems = [
    {
      icon: <Home className="nav-icon" />,
      label: 'Dashboard',
      view: 'dashboard',
      isActive: currentView === 'dashboard',
      hasSubmenu: false,
      onClick: () => onViewChange?.('dashboard')
    },
    {
      icon: <TrendingUp className="nav-icon" />,
      label: 'Sales Trends',
      view: 'sales',
      isActive: currentView === 'sales',
      hasSubmenu: true,
      onClick: () => onViewChange?.('sales')
    },
    {
      icon: <DollarSign className="nav-icon" />,
      label: 'Revenue Analysis',
      view: 'revenue',
      isActive: currentView === 'revenue',
      hasSubmenu: true,
      onClick: () => onViewChange?.('revenue')
    },
    {
      icon: <Package className="nav-icon" />,
      label: 'Products',
      view: 'products',
      isActive: currentView === 'products',
      hasSubmenu: false,
      onClick: () => onViewChange?.('products')
    },
    {
      icon: <BarChart3 className="nav-icon" />,
      label: 'Analytics',
      view: 'analytics',
      isActive: currentView === 'analytics',
      hasSubmenu: true,
      onClick: () => onViewChange?.('analytics')
    },
    {
      icon: <PieChart className="nav-icon" />,
      label: 'Reports',
      view: 'reports',
      isActive: currentView === 'reports',
      hasSubmenu: false,
      onClick: () => onViewChange?.('reports')
    }
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">
              <Zap className="logo-symbol" />
            </div>
            <div className="sidebar-logo-text">
              <h2 className="sidebar-title">InsightPro</h2>
              <p className="sidebar-subtitle">Analytics Dashboard</p>
            </div>
          </div>
          
          {/* Close Button (Mobile) */}
          <button
            onClick={onClose}
            className="sidebar-close-btn"
            aria-label="Close menu"
          >
            <X className="close-icon" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="nav-section">
            <h3 className="nav-section-title">Main</h3>
            <ul className="nav-list">
              {navigationItems.map((item, index) => (
                <li key={index} className="nav-item">
                  <button
                    onClick={item.onClick}
                    className={`nav-link ${item.isActive ? 'nav-link-active' : ''}`}
                  >
                    <div className="nav-link-content">
                      <div className="nav-link-icon">
                        {item.icon}
                      </div>
                      <span className="nav-link-label">{item.label}</span>
                    </div>
                    {item.hasSubmenu && (
                      <div className="nav-link-arrow">
                        <Activity className="arrow-icon" />
                      </div>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Footer Section */}
        <div className="sidebar-footer">
          <div className="footer-section">
            <h3 className="footer-section-title">Account</h3>
            <div className="footer-links">
              <button className="footer-link">
                <User className="footer-icon" />
                <span>Profile</span>
              </button>
              <button className="footer-link">
                <Settings className="footer-icon" />
                <span>Settings</span>
              </button>
              <button className="footer-link logout">
                <LogOut className="footer-icon" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;