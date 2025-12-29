/**
 * Enhanced FilterSidebar Component
 * Professional, intuitive filtering experience
 */

'use client';

import { useState } from 'react';
import { SearchFilters, BusinessCategory } from '@/types/business';
import { 
  FunnelIcon, 
  XMarkIcon,
  CurrencyDollarIcon,
  MapPinIcon,
  Squares2X2Icon,
  AdjustmentsVerticalIcon
} from '@heroicons/react/24/outline';

interface FilterSidebarProps {
  onFilterChange: (filters: SearchFilters) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterSidebar({ onFilterChange, isOpen, onClose }: FilterSidebarProps) {
  const [filters, setFilters] = useState<SearchFilters>({});
  
  const handleFilterUpdate = (key: keyof SearchFilters, value: any) => {
    const newFilters = { ...filters, [key]: value || undefined };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };
  
  const clearFilters = () => {
    setFilters({});
    onFilterChange({});
  };
  
  const hasActiveFilters = Object.values(filters).some(v => v !== undefined && v !== '');
  
  if (!isOpen) return null;
  
  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="fixed lg:sticky top-0 right-0 h-screen w-96 max-w-full bg-white shadow-2xl z-50 
                    overflow-y-auto animate-slide-left lg:animate-none">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 rounded-lg">
                <FunnelIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                {hasActiveFilters && (
                  <p className="text-xs text-orange-600 font-medium mt-0.5">
                    {Object.values(filters).filter(v => v).length} active
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <XMarkIcon className="h-6 w-6 text-gray-500" />
            </button>
          </div>
          
          {/* Category Filter */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <Squares2X2Icon className="h-5 w-5 text-gray-400" />
              Category
            </label>
            <select
              value={filters.category || ''}
              onChange={(e) => handleFilterUpdate('category', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                       focus:ring-2 focus:ring-orange-200 focus:border-orange-400
                       transition-all duration-200 bg-white hover:border-gray-300"
            >
              <option value="">All Categories</option>
              {Object.values(BusinessCategory).map((cat) => (
                <option key={cat} value={cat}>
                  {cat.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </option>
              ))}
            </select>
          </div>
          
          {/* Price Range */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <CurrencyDollarIcon className="h-5 w-5 text-gray-400" />
              Price Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice || ''}
                  onChange={(e) => handleFilterUpdate('minPrice', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:ring-2 focus:ring-orange-200 focus:border-orange-400
                           transition-all duration-200 hover:border-gray-300"
                />
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice || ''}
                  onChange={(e) => handleFilterUpdate('maxPrice', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:ring-2 focus:ring-orange-200 focus:border-orange-400
                           transition-all duration-200 hover:border-gray-300"
                />
              </div>
            </div>
            
            {/* Quick Price Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Under $250K', value: 250000 },
                { label: 'Under $500K', value: 500000 },
                { label: 'Under $1M', value: 1000000 },
                { label: '$1M+', min: 1000000 }
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    if ('min' in preset) {
                      handleFilterUpdate('minPrice', preset.min);
                      handleFilterUpdate('maxPrice', undefined);
                    } else {
                      handleFilterUpdate('maxPrice', preset.value);
                      handleFilterUpdate('minPrice', undefined);
                    }
                  }}
                  className={`
                    px-3 py-2 text-xs font-medium rounded-lg border-2 transition-all duration-200
                    ${(filters.maxPrice === preset.value || filters.minPrice === ('min' in preset ? preset.min : undefined))
                      ? 'bg-orange-50 border-orange-400 text-orange-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }
                  `}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Revenue Range */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <AdjustmentsVerticalIcon className="h-5 w-5 text-gray-400" />
              Revenue Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minRevenue || ''}
                  onChange={(e) => handleFilterUpdate('minRevenue', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:ring-2 focus:ring-orange-200 focus:border-orange-400
                           transition-all duration-200 hover:border-gray-300"
                />
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxRevenue || ''}
                  onChange={(e) => handleFilterUpdate('maxRevenue', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:ring-2 focus:ring-orange-200 focus:border-orange-400
                           transition-all duration-200 hover:border-gray-300"
                />
              </div>
            </div>
          </div>
          
          {/* Location Filter */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <MapPinIcon className="h-5 w-5 text-gray-400" />
              Location
            </label>
            <input
              type="text"
              placeholder="City, State, or Region"
              value={filters.location || ''}
              onChange={(e) => handleFilterUpdate('location', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                       focus:ring-2 focus:ring-orange-200 focus:border-orange-400
                       transition-all duration-200 hover:border-gray-300"
            />
            
            {/* Popular Locations */}
            <div className="flex flex-wrap gap-2">
              {['California', 'Texas', 'Florida', 'New York', 'Colorado'].map((loc) => (
                <button
                  key={loc}
                  onClick={() => handleFilterUpdate('location', filters.location === loc ? '' : loc)}
                  className={`
                    px-3 py-1.5 text-xs font-medium rounded-lg border-2 transition-all duration-200
                    ${filters.location === loc
                      ? 'bg-orange-50 border-orange-400 text-orange-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }
                  `}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>
          
          {/* Sort By */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <AdjustmentsVerticalIcon className="h-5 w-5 text-gray-400" />
              Sort By
            </label>
            <div className="grid grid-cols-1 gap-2">
              {[
                { value: 'newest', label: 'Newest First' },
                { value: 'price', label: 'Price: Low to High' },
                { value: 'revenue', label: 'Revenue: High to Low' }
              ].map((sort) => (
                <button
                  key={sort.value}
                  onClick={() => handleFilterUpdate('sortBy', sort.value as any)}
                  className={`
                    w-full px-4 py-3 text-sm font-medium rounded-xl border-2 transition-all duration-200 text-left
                    ${filters.sortBy === sort.value
                      ? 'bg-orange-50 border-orange-400 text-orange-700'
                      : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  {sort.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="w-full py-3 text-orange-600 bg-orange-50 border-2 border-orange-200 
                         rounded-xl hover:bg-orange-100 font-semibold transition-all duration-200"
              >
                Clear All Filters
              </button>
            )}
            <button
              onClick={onClose}
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white 
                       rounded-xl hover:from-orange-600 hover:to-orange-700 font-semibold 
                       transition-all duration-200 hover:shadow-lg lg:hidden"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
