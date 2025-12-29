/**
 * Regular Search API Route
 * 
 * 🎓 NODE.JS LEARNING:
 * - API routes in Next.js run on the Node.js server (not in the browser)
 * - They handle HTTP requests (GET, POST, etc.)
 * - This is where you'd connect to databases, external APIs, etc.
 */

import { NextRequest, NextResponse } from 'next/server';
import { mockBusinesses } from '@/data/mockBusinesses';
import { Business, SearchResponse } from '@/types/business';

/**
 * Common word expansions - helps match related terms
 * "teacher" → also search for "tutor", etc.
 */
const WORD_EXPANSIONS: { [key: string]: string[] } = {
  // Education
  'teacher': ['tutor', 'tutoring', 'education', 'teaching', 'school', 'learn'],
  'teachers': ['tutor', 'tutoring', 'education', 'teaching', 'school', 'learn'],
  'tutor': ['teacher', 'teaching', 'education', 'school', 'learn'],
  'tutoring': ['teacher', 'teaching', 'education', 'school', 'learn'],
  'education': ['tutor', 'teacher', 'school', 'learn', 'teaching'],
  
  // Pets
  'cat': ['pet', 'feline', 'animal', 'grooming'],
  'dog': ['pet', 'canine', 'animal', 'grooming', 'walking'],
  'pet': ['cat', 'dog', 'animal', 'grooming'],
  'grooming': ['pet', 'salon', 'care'],
  
  // Food
  'food': ['restaurant', 'eat', 'cafe', 'dining', 'cuisine'],
  'eat': ['food', 'restaurant', 'cafe', 'dining'],
  'asian': ['sushi', 'chinese', 'japanese', 'thai', 'vietnamese'],
  'mexican': ['taco', 'burrito', 'latin'],
  
  // Services
  'clean': ['cleaning', 'maid', 'janitorial', 'housekeeping'],
  'cleaning': ['clean', 'maid', 'janitorial', 'housekeeping'],
  'fix': ['repair', 'service', 'maintenance'],
  'repair': ['fix', 'service', 'maintenance', 'mechanic'],
  'marriage': ['wedding', 'bridal', 'event'],
  'wedding': ['marriage', 'bridal', 'event', 'planning'],
  
  // Auto
  'car': ['auto', 'vehicle', 'automotive', 'detailing'],
  'auto': ['car', 'vehicle', 'automotive'],
  'vehicle': ['car', 'auto', 'automotive'],
};

/**
 * Expand query with related terms
 */
function expandQuery(query: string): string[] {
  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const expanded = new Set(words);
  
  words.forEach(word => {
    // Direct expansions
    if (WORD_EXPANSIONS[word]) {
      WORD_EXPANSIONS[word].forEach(exp => expanded.add(exp));
    }
    
    // Stem variations
    if (word.endsWith('s') && word.length > 4) {
      const stem = word.slice(0, -1);
      expanded.add(stem);
      if (WORD_EXPANSIONS[stem]) {
        WORD_EXPANSIONS[stem].forEach(exp => expanded.add(exp));
      }
    }
    if (word.endsWith('ers') && word.length > 5) {
      expanded.add(word.slice(0, -3)); // teachers → teach
    }
    if (word.endsWith('ing') && word.length > 5) {
      expanded.add(word.slice(0, -3)); // teaching → teach
    }
  });
  
  return Array.from(expanded);
}

/**
 * GET /api/search
 * Handles regular keyword-based search with smart expansion
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const location = searchParams.get('location');
    
    console.log('🔍 Search request:', { query, category, location });
    
    let results: Business[] = mockBusinesses;
    
    // Text search with query expansion
    if (query) {
      const searchTerms = expandQuery(query);
      console.log('🔍 Expanded terms:', searchTerms.join(', '));
      
      results = results.filter(business => {
        const searchableText = [
          business.name,
          business.description,
          business.location.city,
          business.location.state,
          ...(business.tags || [])
        ].join(' ').toLowerCase();
        
        // Match if ANY expanded term is found
        return searchTerms.some(term => searchableText.includes(term));
      });
    }
    
    // Category filter
    if (category) {
      results = results.filter(b => b.category === category);
    }
    
    // Price range filter
    if (minPrice) {
      const min = parseInt(minPrice);
      results = results.filter(b => b.metrics.askingPrice >= min);
    }
    
    if (maxPrice) {
      const max = parseInt(maxPrice);
      results = results.filter(b => b.metrics.askingPrice <= max);
    }
    
    // Location filter
    if (location) {
      const lowerLocation = location.toLowerCase();
      results = results.filter(b => 
        b.location.city.toLowerCase().includes(lowerLocation) ||
        b.location.state.toLowerCase().includes(lowerLocation)
      );
    }
    
    const response: SearchResponse = {
      results,
      total: results.length,
      query,
      isAiSearch: false
    };
    
    return NextResponse.json(response, { status: 200 });
    
  } catch (error) {
    console.error('❌ Search API error:', error);
    
    return NextResponse.json(
      { error: 'Failed to perform search' },
      { status: 500 }
    );
  }
}
