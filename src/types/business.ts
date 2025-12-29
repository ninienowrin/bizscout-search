/**
 * TypeScript Types & Interfaces
 * 
 * 🎓 LEARNING: In TypeScript, we use interfaces and types to define the shape of our data.
 * This provides type safety and autocomplete in your IDE.
 */

// Enum for business categories (fixed set of values)
export enum BusinessCategory {
  RETAIL = 'retail',
  HOSPITALITY = 'hospitality',
  AUTOMOTIVE = 'automotive',
  FOOD_BEVERAGE = 'food_beverage',
  SERVICES = 'services',
  REAL_ESTATE = 'real_estate',
  MANUFACTURING = 'manufacturing',
  OTHER = 'other'
}

// Interface for location data
export interface Location {
  city: string;
  state: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// Interface for financial metrics
export interface FinancialMetrics {
  askingPrice: number;
  grossRevenue: number | 'Private';
  cashFlow: number | 'Private';
  ebitda?: number | 'Private';
}

// Main Business interface
export interface Business {
  id: string;
  name: string;
  category: BusinessCategory;
  description: string;
  location: Location;
  metrics: FinancialMetrics;
  yearEstablished?: number;
  employees?: number;
  imageUrl?: string;
  isFavorite?: boolean;
  tags?: string[];
}

// Search filters interface
export interface SearchFilters {
  category?: BusinessCategory;
  minPrice?: number;
  maxPrice?: number;
  minRevenue?: number;
  maxRevenue?: number;
  location?: string;
  sortBy?: 'price' | 'revenue' | 'newest';
}

// API Response types
export interface SearchResponse {
  results: Business[];
  total: number;
  query: string;
  isAiSearch: boolean;
}

// API Error type
export interface ApiError {
  error: string;
  code?: string;
}

