/**
 * MapView Component - Interactive Business Map
 * Premium map interface with markers and clustering
 */

'use client';

import { Business } from '@/types/business';
import { MapPinIcon, BuildingStorefrontIcon } from '@heroicons/react/24/solid';
import { useState, useMemo } from 'react';

interface MapViewProps {
  businesses: Business[];
  onBusinessSelect?: (business: Business) => void;
}

export default function MapView({ businesses, onBusinessSelect }: MapViewProps) {
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [hoveredBusiness, setHoveredBusiness] = useState<string | null>(null);
  
  // Group businesses by state for clustering
  const businessesByState = useMemo(() => {
    const grouped: { [key: string]: Business[] } = {};
    businesses.forEach(business => {
      const state = business.location.state;
      if (!grouped[state]) {
        grouped[state] = [];
      }
      grouped[state].push(business);
    });
    return grouped;
  }, [businesses]);
  
  // State coordinates for positioning (simplified US map)
  const statePositions: { [key: string]: { x: number; y: number } } = {
    'CA': { x: 10, y: 50 },
    'OR': { x: 12, y: 20 },
    'WA': { x: 15, y: 10 },
    'CO': { x: 35, y: 45 },
    'TX': { x: 45, y: 75 },
    'FL': { x: 80, y: 80 },
    'NY': { x: 85, y: 30 },
    'MA': { x: 90, y: 25 },
    'GA': { x: 75, y: 65 },
    'TN': { x: 70, y: 55 },
    'NC': { x: 78, y: 55 },
    'AZ': { x: 25, y: 65 },
    'MN': { x: 50, y: 20 },
  };
  
  const formatCurrency = (value: number | 'Private'): string => {
    if (value === 'Private') return 'Private';
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
    return `$${value}`;
  };
  
  return (
    <div className="relative w-full h-[600px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl overflow-hidden shadow-xl border border-gray-200">
      {/* Map Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600" />
      </div>
      
      {/* Map Title */}
      <div className="absolute top-6 left-6 z-20 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <MapPinIcon className="h-5 w-5 text-orange-500" />
          Business Locations Map
        </h3>
        <p className="text-sm text-gray-600 mt-0.5">{businesses.length} businesses nationwide</p>
      </div>
      
      {/* Legend */}
      <div className="absolute top-6 right-6 z-20 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-xs font-medium text-gray-700">Single Business</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500" />
            <span className="text-xs font-medium text-gray-700">Multiple (Cluster)</span>
          </div>
        </div>
      </div>
      
      {/* Business Markers */}
      <div className="relative w-full h-full">
        {Object.entries(businessesByState).map(([state, stateBiz]) => {
          const position = statePositions[state];
          if (!position) return null;
          
          const isCluster = stateBiz.length > 1;
          const isHovered = stateBiz.some(b => b.id === hoveredBusiness);
          
          return (
            <div
              key={state}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
              style={{ left: `${position.x}%`, top: `${position.y}%` }}
            >
              {/* Marker */}
              <button
                onClick={() => setSelectedBusiness(stateBiz[0])}
                onMouseEnter={() => setHoveredBusiness(stateBiz[0].id)}
                onMouseLeave={() => setHoveredBusiness(null)}
                className={`
                  relative flex items-center justify-center
                  rounded-full font-bold text-white shadow-lg
                  transition-all duration-300 hover:scale-125
                  ${isCluster 
                    ? 'w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500' 
                    : 'w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600'
                  }
                  ${isHovered ? 'ring-4 ring-white scale-125' : ''}
                `}
              >
                {isCluster ? (
                  <span className="text-sm">{stateBiz.length}</span>
                ) : (
                  <BuildingStorefrontIcon className="h-5 w-5" />
                )}
                
                {/* Pulse Animation */}
                <span className={`
                  absolute inset-0 rounded-full animate-ping opacity-75
                  ${isCluster ? 'bg-purple-400' : 'bg-orange-400'}
                `} />
              </button>
              
              {/* Hover Card */}
              {isHovered && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 
                              bg-white rounded-xl shadow-2xl p-4 z-50 animate-fade-in border border-gray-200">
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 
                                w-3 h-3 bg-white border-r border-b border-gray-200" />
                  {stateBiz.slice(0, 3).map((biz, idx) => (
                    <div key={biz.id} className={`${idx > 0 ? 'mt-3 pt-3 border-t border-gray-100' : ''}`}>
                      <h4 className="font-bold text-sm text-gray-900 line-clamp-1">{biz.name}</h4>
                      <p className="text-xs text-gray-600 mt-0.5">{biz.location.city}, {biz.location.state}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs font-semibold text-orange-600">
                          {formatCurrency(biz.metrics.askingPrice)}
                        </span>
                        <span className="text-xs text-gray-500">asking</span>
                      </div>
                    </div>
                  ))}
                  {stateBiz.length > 3 && (
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      +{stateBiz.length - 3} more businesses
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Selected Business Panel */}
      {selectedBusiness && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-[500px] max-w-[90%] z-30
                      bg-white rounded-2xl shadow-2xl p-6 animate-slide-up">
          <button
            onClick={() => setSelectedBusiness(null)}
            className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2 pr-8">
            {selectedBusiness.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 flex items-center gap-1.5">
            <MapPinIcon className="h-4 w-4" />
            {selectedBusiness.location.city}, {selectedBusiness.location.state}
          </p>
          
          <p className="text-sm text-gray-700 mb-4 line-clamp-2">
            {selectedBusiness.description}
          </p>
          
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-xs text-gray-600 mb-1">Asking Price</p>
              <p className="font-bold text-gray-900">{formatCurrency(selectedBusiness.metrics.askingPrice)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-xs text-gray-600 mb-1">Revenue</p>
              <p className="font-bold text-gray-900">{formatCurrency(selectedBusiness.metrics.grossRevenue)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-xs text-gray-600 mb-1">Cash Flow</p>
              <p className="font-bold text-gray-900">{formatCurrency(selectedBusiness.metrics.cashFlow)}</p>
            </div>
          </div>
          
          <button
            onClick={() => onBusinessSelect?.(selectedBusiness)}
            className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white 
                     font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 
                     transition-all duration-200 hover:shadow-lg"
          >
            View Full Details
          </button>
        </div>
      )}
      
      {/* Grid Lines (decorative) */}
      <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}

