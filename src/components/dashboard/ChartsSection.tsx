import React, { useState } from 'react';
import { TrendingUp, BarChart3, PieChart, Download, Filter } from 'lucide-react';
import SalesChart from '../charts/SalesChart';
import RevenueChart from '../charts/RevenueChart';
import TopProductsChart from '../charts/TopProductsChart';
import FilterBar from '../filters/FilterBar';
import { salesData, revenueData, topProductsData, revenueByCategoryData } from '../../services/mockData';

const ChartsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('sales');
  const [filters, setFilters] = useState<any>({});

  const tabs = [
    { id: 'sales', label: 'Sales Trends', icon: <TrendingUp className="h-4 w-4" /> },
    { id: 'revenue', label: 'Revenue Analysis', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'products', label: 'Top Products', icon: <PieChart className="h-4 w-4" /> }
  ];

  const handleFiltersChange = (newFilters: any) => {
    setFilters(newFilters);
    // Here you would typically filter your data based on the new filters
    console.log('Filters changed:', newFilters);
  };

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
    // Implement search functionality
  };

  const handleExport = () => {
    console.log('Export data');
    // Implement export functionality
  };

  const handleRefresh = () => {
    console.log('Refresh data');
    // Implement refresh functionality
  };

  const renderChart = () => {
    switch (activeTab) {
      case 'sales':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Monthly Sales Trend</h3>
                  <p className="text-sm text-gray-600">Track your sales performance over time</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="btn btn-secondary px-3 py-1.5 text-sm">
                    <Filter className="h-4 w-4 mr-1" />
                    Filter
                  </button>
                  <button className="btn btn-secondary px-3 py-1.5 text-sm">
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </button>
                </div>
              </div>
              <SalesChart data={salesData} type="area" height={350} />
            </div>
          </div>
        );
      
      case 'revenue':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Revenue Breakdown</h3>
                  <p className="text-sm text-gray-600">Monthly revenue analysis and trends</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="btn btn-secondary px-3 py-1.5 text-sm">
                    <Filter className="h-4 w-4 mr-1" />
                    Filter
                  </button>
                  <button className="btn btn-secondary px-3 py-1.5 text-sm">
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </button>
                </div>
              </div>
              <RevenueChart data={revenueData} type="bar" height={350} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Revenue by Category</h4>
                <RevenueChart data={revenueByCategoryData} type="pie" height={250} />
              </div>
              
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Revenue Trend</h4>
                <RevenueChart data={revenueData} type="bar" height={250} />
              </div>
            </div>
          </div>
        );
      
      case 'products':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Top Performing Products</h3>
                  <p className="text-sm text-gray-600">Best-selling products by sales volume</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="btn btn-secondary px-3 py-1.5 text-sm">
                    <Filter className="h-4 w-4 mr-1" />
                    Filter
                  </button>
                  <button className="btn btn-secondary px-3 py-1.5 text-sm">
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </button>
                </div>
              </div>
              <TopProductsChart data={topProductsData} height={400} />
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <FilterBar 
        onFiltersChange={handleFiltersChange}
        onSearch={handleSearch}
        onExport={handleExport}
        onRefresh={handleRefresh}
      />

      {/* Chart Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-1">
        <div className="flex space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary-50 text-primary-700 border border-primary-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chart Content */}
      {renderChart()}
    </div>
  );
};

export default ChartsSection;
