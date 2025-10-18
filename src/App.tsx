import React, { useState, lazy, Suspense } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import HeroSection from './components/dashboard/HeroSection';
import LazyComponent from './components/ui/LazyComponent';
import ProductsSimple from './pages/ProductsSimple';
import AnalyticsSimple from './pages/AnalyticsSimple';
import './style.css';

// Lazy load components for better performance
const OptimizedChartsSection = lazy(() => import('./components/dashboard/OptimizedChartsSection'));
const SalesTrends = lazy(() => import('./pages/SalesTrends'));
const RevenueAnalysis = lazy(() => import('./pages/RevenueAnalysis'));

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSidebarClose = () => {
    setIsMenuOpen(false);
  };

  const handleViewChange = (view: string) => {
    setCurrentView(view);
  };

  const handleSettingsClick = () => {
    console.log('Settings clicked');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'sales':
        return (
          <LazyComponent>
            <SalesTrends />
          </LazyComponent>
        );
      case 'revenue':
        return (
          <LazyComponent>
            <RevenueAnalysis />
          </LazyComponent>
        );
      case 'products':
        return <ProductsSimple />;
      case 'analytics':
        return <AnalyticsSimple />;
      case 'reports':
        return (
          <div className="page-placeholder">
            <h1>Reports</h1>
            <p>Reports page coming soon...</p>
          </div>
        );
      case 'dashboard':
      default:
        return (
          <div className="dashboard-container">
            <HeroSection />
            <LazyComponent>
              <OptimizedChartsSection />
            </LazyComponent>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Header */}
      <Header 
        onMenuToggle={handleMenuToggle} 
        isMenuOpen={isMenuOpen}
        onSettingsClick={handleSettingsClick}
        onViewChange={handleViewChange}
      />
      
      {/* Main Content Area */}
      <div className="main-content">
        {/* Sidebar */}
        <Sidebar 
          isOpen={isMenuOpen} 
          onClose={handleSidebarClose}
          onViewChange={handleViewChange}
          currentView={currentView}
        />
        
        {/* Dashboard Content */}
        <div className="dashboard-content">
          <main className="dashboard-main">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
