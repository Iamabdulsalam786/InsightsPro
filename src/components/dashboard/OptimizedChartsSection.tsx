import React, { useState, lazy, Suspense, useCallback } from 'react';
import { TrendingUp, BarChart3, PieChart, Download, RefreshCw, Filter, Search, Zap } from 'lucide-react';
import LazyComponent from '../ui/LazyComponent';
import useMemoizedData from '../../hooks/useMemoizedData';
import { salesData, revenueData, topProductsData, revenueByCategoryData } from '../../services/mockData';

// Lazy load the MemoizedChart component
const MemoizedChart = lazy(() => import('../charts/MemoizedChart'));

const OptimizedChartsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('sales');
  const [filters, setFilters] = useState<any>({});

  const tabs = [
    { id: 'sales', label: 'Sales Trends', icon: <TrendingUp className="tab-icon" /> },
    { id: 'revenue', label: 'Revenue Analysis', icon: <BarChart3 className="tab-icon" /> },
    { id: 'products', label: 'Top Products', icon: <PieChart className="tab-icon" /> }
  ];

  // Memoize data processing
  const getFilteredSalesData = useCallback((data: any[], currentFilters: any) => {
    console.log('Filtering sales data with:', currentFilters);
    return data;
  }, []);

  const getFilteredRevenueData = useCallback((data: any[], currentFilters: any) => {
    console.log('Filtering revenue data with:', currentFilters);
    return data;
  }, []);

  const getFilteredTopProductsData = useCallback((data: any[], currentFilters: any) => {
    console.log('Filtering top products data with:', currentFilters);
    return data;
  }, []);

  const getFilteredRevenueByCategoryData = useCallback((data: any[], currentFilters: any) => {
    console.log('Filtering revenue by category data with:', currentFilters);
    return data;
  }, []);

  const memoizedSalesData = useMemoizedData(salesData, (data) => getFilteredSalesData(data, filters));
  const memoizedRevenueData = useMemoizedData(revenueData, (data) => getFilteredRevenueData(data, filters));
  const memoizedTopProductsData = useMemoizedData(topProductsData, (data) => getFilteredTopProductsData(data, filters));
  const memoizedRevenueByCategoryData = useMemoizedData(revenueByCategoryData, (data) => getFilteredRevenueByCategoryData(data, filters));

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  const handleFiltersChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
  };

  const handleExport = () => {
    console.log('Export data');
  };

  const handleRefresh = () => {
    console.log('Refresh data');
  };

  const renderChart = () => {
    switch (activeTab) {
      case 'sales':
        return (
          <div className="chart-section">
            <div className="chart-header">
              <div className="chart-title-section">
                <h3 className="chart-title">Monthly Sales Trend</h3>
                <p className="chart-subtitle">Track your sales performance over time</p>
              </div>
              <div className="chart-actions">
                <button className="chart-action-btn secondary">
                  <Filter className="action-icon" />
                  Filter
                </button>
                <button className="chart-action-btn primary">
                  <Download className="action-icon" />
                  Export
                </button>
              </div>
            </div>
            <div className="chart-content">
              <LazyComponent>
                <MemoizedChart 
                  type="sales" 
                  data={memoizedSalesData} 
                  chartType="area" 
                  height={400} 
                />
              </LazyComponent>
            </div>
          </div>
        );
      
      case 'revenue':
        return (
          <div className="chart-section">
            <div className="chart-header">
              <div className="chart-title-section">
                <h3 className="chart-title">Revenue Analysis</h3>
                <p className="chart-subtitle">Analyze revenue patterns and profitability</p>
              </div>
              <div className="chart-actions">
                <button className="chart-action-btn secondary">
                  <Filter className="action-icon" />
                  Filter
                </button>
                <button className="chart-action-btn primary">
                  <Download className="action-icon" />
                  Export
                </button>
              </div>
            </div>
            <div className="chart-content">
              <LazyComponent>
                <MemoizedChart 
                  type="revenue" 
                  data={memoizedRevenueData} 
                  categoryData={memoizedRevenueByCategoryData}
                  chartType="bar" 
                  height={400} 
                />
              </LazyComponent>
            </div>
          </div>
        );
      
      case 'products':
        return (
          <div className="chart-section">
            <div className="chart-header">
              <div className="chart-title-section">
                <h3 className="chart-title">Top Products</h3>
                <p className="chart-subtitle">Best performing products by sales</p>
              </div>
              <div className="chart-actions">
                <button className="chart-action-btn secondary">
                  <Filter className="action-icon" />
                  Filter
                </button>
                <button className="chart-action-btn primary">
                  <Download className="action-icon" />
                  Export
                </button>
              </div>
            </div>
            <div className="chart-content">
              <LazyComponent>
                <MemoizedChart 
                  type="products" 
                  data={memoizedTopProductsData} 
                  chartType="horizontal" 
                  height={400} 
                />
              </LazyComponent>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="charts-section">
      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-content">
          <div className="filter-left">
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search analytics, reports..."
                className="search-input"
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
            <button className="filter-btn">
              <Filter className="filter-icon" />
              Advanced Filters
            </button>
          </div>
          
          <div className="filter-right">
            <button className="action-btn secondary" onClick={handleRefresh}>
              <RefreshCw className="btn-icon" />
              Refresh
            </button>
            <button className="action-btn primary" onClick={handleExport}>
              <Download className="btn-icon" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Chart Tabs */}
      <div className="chart-tabs">
        <div className="tabs-container">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`tab-button ${activeTab === tab.id ? 'tab-active' : ''}`}
            >
              <div className="tab-content">
                {tab.icon}
                <span className="tab-label">{tab.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chart Content */}
      <div className="chart-container">
        {renderChart()}
      </div>
    </div>
  );
};

export default OptimizedChartsSection;