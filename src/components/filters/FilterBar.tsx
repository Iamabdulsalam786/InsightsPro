import React, { useState } from 'react';
import { Search, Download, RefreshCw, X } from 'lucide-react';
import DateRangeFilter from './DateRangeFilter';
import AdvancedFilters from './AdvancedFilters';

interface FilterBarProps {
  onFiltersChange: (filters: any) => void;
  onSearch: (query: string) => void;
  onExport: () => void;
  onRefresh: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ 
  onFiltersChange, 
  onSearch, 
  onExport, 
  onRefresh 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<any>({});

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleFiltersChange = (filters: any) => {
    setActiveFilters(filters);
    onFiltersChange(filters);
  };

  const handleDateChange = (startDate: string, endDate: string) => {
    const newFilters = { ...activeFilters, startDate, endDate };
    setActiveFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleReset = () => {
    setActiveFilters({});
    setSearchQuery('');
    onFiltersChange({});
    onSearch('');
  };

  const getActiveFiltersCount = () => {
    return Object.values(activeFilters).filter(value => 
      value !== '' && value !== undefined && value !== null
    ).length;
  };

  return (
    <div className="card p-4 sm:p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left Section - Search and Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
          {/* Search */}
          <form onSubmit={handleSearch} className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search analytics, reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10 pr-4 py-3 w-full sm:w-80 text-sm font-medium shadow-sm hover:shadow-md focus:shadow-lg"
            />
          </form>

          {/* Date Range Filter */}
          <DateRangeFilter 
            onDateChange={handleDateChange}
            onReset={handleReset}
          />

          {/* Advanced Filters */}
          <AdvancedFilters 
            onFiltersChange={handleFiltersChange}
            onReset={handleReset}
          />
        </div>

        {/* Right Section - Actions and Active Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
          {/* Active Filters Display */}
          {getActiveFiltersCount() > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-xs sm:text-sm text-gray-600">
                {getActiveFiltersCount()} filter{getActiveFiltersCount() !== 1 ? 's' : ''} applied
              </span>
              <button
                onClick={handleReset}
                className="flex items-center space-x-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors duration-200"
              >
                <X className="h-3 w-3" />
                <span>Clear All</span>
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              onClick={onRefresh}
              className="flex items-center justify-center space-x-1 px-3 py-2 text-xs sm:text-sm text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 flex-1 sm:flex-none"
            >
              <RefreshCw className="h-4 w-4" />
              <span className="hidden xs:inline">Refresh</span>
            </button>
            
            <button
              onClick={onExport}
              className="flex items-center justify-center space-x-1 px-3 py-2 text-xs sm:text-sm text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors duration-200 flex-1 sm:flex-none"
            >
              <Download className="h-4 w-4" />
              <span className="hidden xs:inline">Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Summary */}
      {getActiveFiltersCount() > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Active filters:</span>
            
            {activeFilters.startDate && activeFilters.endDate && (
              <span className="inline-flex items-center px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full">
                {new Date(activeFilters.startDate).toLocaleDateString()} - {new Date(activeFilters.endDate).toLocaleDateString()}
              </span>
            )}
            
            {activeFilters.category && activeFilters.category !== 'All Categories' && (
              <span className="inline-flex items-center px-2 py-1 bg-success-100 text-success-800 text-xs rounded-full">
                {activeFilters.category}
              </span>
            )}
            
            {activeFilters.status && activeFilters.status !== 'All Status' && (
              <span className="inline-flex items-center px-2 py-1 bg-warning-100 text-warning-800 text-xs rounded-full">
                {activeFilters.status}
              </span>
            )}
            
            {activeFilters.region && activeFilters.region !== 'All Regions' && (
              <span className="inline-flex items-center px-2 py-1 bg-secondary-100 text-secondary-800 text-xs rounded-full">
                {activeFilters.region}
              </span>
            )}
            
            {(activeFilters.minAmount || activeFilters.maxAmount) && (
              <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">
                ${activeFilters.minAmount || '0'} - ${activeFilters.maxAmount || '∞'}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
