/**
 * BusinessCard - Exact BizScout Style
 */

'use client';

import { Business } from '@/types/business';
import { MapPinIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';

interface BusinessCardProps {
  business: Business;
}

export default function BusinessCard({ business }: BusinessCardProps) {
  const [isFavorite, setIsFavorite] = useState(business.isFavorite || false);
  
  const formatCurrency = (value: number | 'Private'): string => {
    if (value === 'Private') return 'Private';
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
    return `$${value.toLocaleString()}`;
  };
  
  // Get emoji/icon for category
  const getCategoryIcon = (category: string): string => {
    const icons: { [key: string]: string } = {
      'food_beverage': '☕',
      'automotive': '🚗',
      'services': '🔧',
      'retail': '🛍️',
      'real_estate': '🏢',
    };
    return icons[category] || '🏪';
  };
  
  const getCategoryColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      'food_beverage': 'bg-orange-100',
      'automotive': 'bg-blue-100',
      'services': 'bg-green-100',
      'retail': 'bg-purple-100',
      'real_estate': 'bg-red-100',
    };
    return colors[category] || 'bg-gray-100';
  };
  
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      {/* Header Row */}
      <div className="flex items-start justify-between mb-3">
        {/* Category Icon */}
        <div className={`w-10 h-10 rounded-lg ${getCategoryColor(business.category)} flex items-center justify-center text-2xl`}>
          {getCategoryIcon(business.category)}
        </div>
        
        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          {isFavorite ? (
            <HeartSolidIcon className="w-6 h-6 text-red-500" />
          ) : (
            <HeartIcon className="w-6 h-6" />
          )}
        </button>
      </div>
      
      {/* Business Name */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
        {business.name}
      </h3>
      
      {/* Location */}
      <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-3">
        <MapPinIcon className="w-4 h-4" />
        <span>{business.location.city}, {business.location.state}, {business.location.country}</span>
      </div>
      
      {/* Description */}
      <p className="text-sm text-gray-700 mb-4 line-clamp-2">
        {business.description}
      </p>
      
      {/* Financial Metrics - 3 columns like BizScout */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div>
          <div className="text-xs text-gray-500 mb-1">Asking Price</div>
          <div className="text-base font-semibold text-gray-900">
            {formatCurrency(business.metrics.askingPrice)}
          </div>
        </div>
        
        <div>
          <div className="text-xs text-gray-500 mb-1">Gross Revenue</div>
          <div className="text-base font-semibold text-gray-900">
            {formatCurrency(business.metrics.grossRevenue)}
          </div>
        </div>
        
        <div>
          <div className="text-xs text-gray-500 mb-1">Cash Flow</div>
          <div className="text-base font-semibold text-gray-900">
            {formatCurrency(business.metrics.cashFlow)}
          </div>
        </div>
      </div>
    </div>
  );
}
