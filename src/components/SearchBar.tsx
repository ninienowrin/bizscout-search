/**
 * SearchBar - Exact BizScout Style
 */

'use client';

import { useState, FormEvent } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface SearchBarProps {
  onSearch: (query: string, useAI: boolean) => void;
  isLoading?: boolean;
}

export default function SearchBar({ onSearch, isLoading = false }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [useAI, setUseAI] = useState(false);
  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(query.trim(), useAI);
  };
  
  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    
    // If query is cleared, reset to all businesses
    if (newQuery.trim() === '') {
      onSearch('', false);
    }
  };
  
  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          
          <input
            type="text"
            value={query}
            onChange={handleQueryChange}
            placeholder={useAI 
              ? "Try: Show me every laundromat that has 200K in annual revenue"
              : "Search by state, industry, etc."
            }
            className="w-full pl-14 pr-36 py-4 text-base bg-white border border-gray-300 rounded-2xl 
                     focus:outline-none focus:border-gray-400 text-gray-900 placeholder-gray-400"
            disabled={isLoading}
          />
          
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 
                     bg-black hover:bg-gray-800 text-white px-6 py-2.5 rounded-xl text-sm font-medium
                     disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                <span>Searching...</span>
              </span>
            ) : (
              <svg className="w-5 h-5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </button>
        </div>
      </form>
      
      {/* AI Toggle & Advanced Filters */}
      <div className="flex items-center justify-between">
        {/* AI Toggle Switch - Exact BizScout style */}
        <div className="flex items-center gap-3">
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
          <span className="text-gray-900 font-medium">Search with AI</span>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full font-medium">Beta</span>
          
          {/* Toggle Switch */}
          <button
            type="button"
            onClick={() => setUseAI(!useAI)}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${useAI ? 'bg-black' : 'bg-gray-300'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${useAI ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>
        
        {/* Advanced Filters */}
        <button
          type="button"
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium text-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          <span>Advanced Filters</span>
        </button>
      </div>
    </div>
  );
}
