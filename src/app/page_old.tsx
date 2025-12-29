/**
 * Main Page Component
 * 
 * 🎓 FULL STACK INTEGRATION:
 * - Client-side state management
 * - API calls to backend (Node.js routes)
 * - Combining multiple components
 * - Async operations with useEffect
 * - Error handling
 */

'use client';

import { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import BusinessCard from '@/components/BusinessCard';
import FilterSidebar from '@/components/FilterSidebar';
import { Business, SearchFilters, SearchResponse } from '@/types/business';
import { FunnelIcon } from '@heroicons/react/24/outline';

export default function Home() {
  // 🎓 STATE: Multiple pieces of state for different concerns
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAiSearch, setIsAiSearch] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [totalResults, setTotalResults] = useState(0);
  
  // 🎓 INITIAL DATA LOAD: useEffect runs on component mount
  useEffect(() => {
    loadAllBusinesses();
  }, []);
  
  // Function to load all businesses (default view)
  const loadAllBusinesses = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // 🎓 API CALL: Fetch from our Node.js backend
      const response = await fetch('/api/search?q=');
      
      if (!response.ok) {
        throw new Error('Failed to load businesses');
      }
      
      const data: SearchResponse = await response.json();
      setBusinesses(data.results);
      setTotalResults(data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };
  
  // 🎓 SEARCH HANDLER: Called when user searches
  const handleSearch = async (query: string, useAI: boolean) => {
    try {
      setIsLoading(true);
      setError(null);
      setSearchQuery(query);
      setIsAiSearch(useAI);
      
      let response: Response;
      
      if (useAI) {
        // 🎓 POST REQUEST: For AI search
        response = await fetch('/api/search/ai', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query }),
        });
      } else {
        // 🎓 GET REQUEST: For regular search
        const params = new URLSearchParams({ q: query });
        
        // Add filters to query params
        if (filters.category) params.append('category', filters.category);
        if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
        if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
        if (filters.location) params.append('location', filters.location);
        
        response = await fetch(`/api/search?${params.toString()}`);
      }
      
      if (!response.ok) {
        throw new Error('Search failed');
      }
      
      const data: SearchResponse = await response.json();
      setBusinesses(data.results);
      setTotalResults(data.total);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setIsLoading(false);
    }
  };
  
  // Apply filters (for non-AI search)
  const handleFilterChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    
    // If there's an active search, re-run it with new filters
    if (searchQuery && !isAiSearch) {
      handleSearch(searchQuery, false);
    }
  };
  
  // Apply sorting
  const getSortedBusinesses = () => {
    const sorted = [...businesses];
    
    if (filters.sortBy === 'price') {
      sorted.sort((a, b) => a.metrics.askingPrice - b.metrics.askingPrice);
    } else if (filters.sortBy === 'revenue') {
      sorted.sort((a, b) => {
        const aRev = typeof a.metrics.grossRevenue === 'number' ? a.metrics.grossRevenue : 0;
        const bRev = typeof b.metrics.grossRevenue === 'number' ? b.metrics.grossRevenue : 0;
        return bRev - aRev;
      });
    }
    
    return sorted;
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Biz<span className="text-orange-500">Scout</span>
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Find your next business opportunity
              </p>
            </div>
            
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              <FunnelIcon className="h-5 w-5" />
              <span>Filters</span>
            </button>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>
        
        {/* Results Section */}
        <div className="flex gap-8">
          {/* Listings */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {searchQuery ? 'Search Results' : 'All Listings'}
                </h2>
                <p className="text-gray-600 mt-1">
                  Showing {getSortedBusinesses().length} of {totalResults} businesses
                  {isAiSearch && <span className="ml-2 text-purple-600 font-medium">✨ AI Search</span>}
                </p>
              </div>
              
              {/* Desktop Filter Toggle */}
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                <FunnelIcon className="h-5 w-5" />
                <span>Filters</span>
              </button>
            </div>
            
            {/* Error State */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">
                <strong>Error:</strong> {error}
              </div>
            )}
            
            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
              </div>
            )}
            
            {/* Business Cards Grid */}
            {!isLoading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {getSortedBusinesses().map((business) => (
                  <BusinessCard key={business.id} business={business} />
                ))}
              </div>
            )}
            
            {/* Empty State */}
            {!isLoading && !error && businesses.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-gray-600">No businesses found</p>
                <p className="text-gray-500 mt-2">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
          
          {/* Filter Sidebar */}
          <FilterSidebar 
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            onFilterChange={handleFilterChange}
          />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            Built with Next.js, TypeScript, TailwindCSS • Interview Project Demo
          </p>
        </div>
      </footer>
    </div>
  );
}
