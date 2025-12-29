/**
 * Scalable AI Search - Works with 10,000+ businesses
 * 
 * Strategy:
 * 1. FAST PASS: Quick keyword/category filter (10,000 → ~50-100)
 * 2. AI PASS: Send only candidates to AI for semantic ranking
 * 
 * For PRODUCTION with millions of records, you'd add:
 * - Vector embeddings (OpenAI/Voyage/Cohere)
 * - Vector database (Pinecone/Weaviate/pgvector)
 * - Pre-computed search indices
 */

import { NextRequest, NextResponse } from 'next/server';
import { mockBusinesses } from '@/data/mockBusinesses';
import { Business } from '@/types/business';

// Maximum candidates to send to AI (keeps costs low, response fast)
const MAX_CANDIDATES_FOR_AI = 50;

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();
    
    if (!query || query.trim().length === 0) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }
    
    console.log('\n========== SCALABLE AI SEARCH ==========');
    console.log('📝 Query:', query);
    console.log('📊 Total businesses in DB:', mockBusinesses.length);
    
    // STEP 1: Fast keyword filtering (runs in milliseconds even with 100k records)
    const startFilter = Date.now();
    const candidates = fastFilterCandidates(query, mockBusinesses);
    console.log(`⚡ Fast filter: ${mockBusinesses.length} → ${candidates.length} candidates (${Date.now() - startFilter}ms)`);
    
    // If no candidates, return empty
    if (candidates.length === 0) {
      console.log('❌ No candidates found');
      console.log('==========================================\n');
      return NextResponse.json({
        results: [],
        total: 0,
        query,
        isAiSearch: true
      });
    }
    
    // STEP 2: If we have OpenRouter, use AI for semantic ranking
    if (process.env.OPENROUTER_API_KEY && candidates.length > 0) {
      try {
        const startAI = Date.now();
        const aiRankedResults = await rankWithAI(query, candidates.slice(0, MAX_CANDIDATES_FOR_AI));
        console.log(`🤖 AI ranking: ${candidates.length} → ${aiRankedResults.length} results (${Date.now() - startAI}ms)`);
        console.log('==========================================\n');
        
        return NextResponse.json({
          results: aiRankedResults,
          total: aiRankedResults.length,
          query,
          isAiSearch: true
        });
      } catch {
        console.error('❌ AI ranking failed, returning filtered results');
      }
    }
    
    // Fallback: Return keyword-filtered results
    console.log('✅ Returning', candidates.length, 'filtered results (no AI)');
    console.log('==========================================\n');
    
    return NextResponse.json({
      results: candidates.slice(0, 20),
      total: candidates.length,
      query,
      isAiSearch: false
    });
    
  } catch (error) {
    console.error('❌ Search error:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}

/**
 * Common word expansions for fast filter
 * These are NOT for AI - just to catch potential candidates
 * Be INCLUSIVE here - better to include false positives than miss matches
 */
const QUICK_EXPANSIONS: { [key: string]: string[] } = {
  // Education
  'teacher': ['tutor', 'education', 'teaching', 'school', 'learn'],
  'tutor': ['teacher', 'education', 'teaching', 'school', 'learn'],
  'education': ['tutor', 'teacher', 'school', 'learn'],
  'school': ['tutor', 'teacher', 'education', 'daycare'],
  
  // Pets
  'cat': ['pet', 'animal', 'groom'],
  'dog': ['pet', 'animal', 'groom', 'walk'],
  'pet': ['cat', 'dog', 'animal', 'groom'],
  
  // Food
  'food': ['restaurant', 'eat', 'cafe', 'dining'],
  'eat': ['food', 'restaurant', 'cafe', 'dining'],
  'asian': ['sushi', 'restaurant', 'food'],
  
  // Services
  'clean': ['cleaning', 'maid', 'janitorial'],
  'fix': ['repair', 'service', 'maintenance'],
  'marriage': ['wedding', 'event', 'bridal'],
  'wedding': ['marriage', 'event', 'bridal'],
  
  // Auto
  'car': ['auto', 'vehicle', 'automotive'],
  'auto': ['car', 'vehicle', 'automotive'],
};

/**
 * FAST PASS: Keyword-based filtering (INCLUSIVE)
 * Goal: Don't miss potential matches - AI will do precision later
 */
function fastFilterCandidates(query: string, businesses: Business[]): Business[] {
  const queryLower = query.toLowerCase();
  let queryWords = queryLower.split(/\s+/).filter(w => w.length > 2);
  
  // Expand query words with common variations
  const expandedWords = new Set(queryWords);
  queryWords.forEach(word => {
    // Add direct expansions
    if (QUICK_EXPANSIONS[word]) {
      QUICK_EXPANSIONS[word].forEach(exp => expandedWords.add(exp));
    }
    // Add word stem (e.g., "teachers" → "teach")
    if (word.endsWith('s') && word.length > 4) {
      expandedWords.add(word.slice(0, -1));
    }
    if (word.endsWith('ers') && word.length > 5) {
      expandedWords.add(word.slice(0, -3)); // teachers → teach
    }
    if (word.endsWith('ing') && word.length > 5) {
      expandedWords.add(word.slice(0, -3)); // teaching → teach
    }
  });
  
  queryWords = Array.from(expandedWords);
  console.log('🔍 Expanded search words:', queryWords.join(', '));
  
  // Build a simple scoring for fast filtering
  const scored = businesses.map(business => {
    const searchableText = buildSearchableText(business);
    let score = 0;
    
    // Check each query word
    for (const word of queryWords) {
      if (searchableText.includes(word)) {
        score += 10;
      }
      // Partial match (first 4 chars)
      if (word.length >= 4) {
        const partial = word.slice(0, 4);
        if (searchableText.includes(partial)) {
          score += 3;
        }
      }
    }
    
    // Category keywords boost
    const categoryBoosts: { [key: string]: string[] } = {
      'food_beverage': ['food', 'eat', 'restaurant', 'coffee', 'cafe', 'bakery', 'bar', 'pizza', 'sushi', 'asian', 'chinese', 'mexican', 'italian'],
      'automotive': ['car', 'auto', 'vehicle', 'wash', 'repair', 'tire', 'oil', 'detail'],
      'services': ['service', 'clean', 'fitness', 'gym', 'pet', 'groom', 'daycare', 'plumb', 'hvac', 'tutor', 'teach', 'education', 'wedding', 'event'],
      'retail': ['store', 'shop', 'retail', 'buy', 'sell', 'boutique'],
      'real_estate': ['property', 'real estate', 'storage', 'rental', 'laundro', 'park', 'marina']
    };
    
    for (const [category, keywords] of Object.entries(categoryBoosts)) {
      if (keywords.some(kw => queryWords.some(qw => qw.includes(kw) || kw.includes(qw))) && business.category === category) {
        score += 15;
      }
    }
    
    return { business, score };
  });
  
  // Return businesses with score > 0, sorted by score
  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(s => s.business);
}

/**
 * Build searchable text for a business (pre-compute this in production!)
 */
function buildSearchableText(business: Business): string {
  return [
    business.name,
    business.description,
    business.category,
    business.location.city,
    business.location.state,
    ...(business.tags || [])
  ].join(' ').toLowerCase();
}

/**
 * AI PASS: Semantic ranking of candidates
 * Only called with pre-filtered candidates (max 50)
 */
async function rankWithAI(query: string, candidates: Business[]): Promise<Business[]> {
  // Create compact representation for AI
  const candidateSummary = candidates.map((b, i) => 
    `${i}: ${b.name} | ${b.category} | ${b.location.city}, ${b.location.state} | $${b.metrics.askingPrice} | ${b.tags?.slice(0, 3).join(', ')}`
  ).join('\n');
  
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://bizscout-search.vercel.app',
      'X-Title': 'BizScout Search'
    },
    body: JSON.stringify({
      model: 'anthropic/claude-3.5-sonnet',
      messages: [{
        role: 'user',
        content: `User is searching for businesses: "${query}"

Here are the candidate businesses (index: name | category | location | price | tags):
${candidateSummary}

Task: Return the indices of businesses that BEST match what the user wants, in order of relevance.
Consider semantic meaning (e.g., "cat grooming" = pet services, "marriage" = wedding).
Fix any typos mentally when understanding the query.

Return ONLY a JSON array of indices, e.g.: [2, 5, 0, 8]
Return empty array [] if none match well.`
      }],
      temperature: 0.1,
      max_tokens: 200
    })
  });

  if (!response.ok) {
    throw new Error('OpenRouter API failed');
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content || '[]';
  
  // Parse the indices
  const cleanedContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  
  try {
    const indices: number[] = JSON.parse(cleanedContent);
    console.log('🎯 AI selected indices:', indices);
    
    // Map indices back to businesses
    return indices
      .filter(i => i >= 0 && i < candidates.length)
      .map(i => candidates[i]);
  } catch {
    console.error('Failed to parse AI response:', cleanedContent);
    // Return candidates as-is if parsing fails
    return candidates.slice(0, 10);
  }
}

/**
 * =====================================================
 * PRODUCTION SCALING GUIDE
 * =====================================================
 * 
 * For 10,000+ to millions of records, add these:
 * 
 * 1. VECTOR EMBEDDINGS (one-time setup):
 *    - Use OpenAI/Voyage/Cohere to create embeddings for each business
 *    - Store in vector DB (Pinecone, Weaviate, Qdrant, pgvector)
 *    
 *    Example:
 *    const embedding = await openai.embeddings.create({
 *      model: "text-embedding-3-small",
 *      input: business.name + " " + business.description
 *    });
 * 
 * 2. SEARCH FLOW:
 *    Query → Embed query → Vector similarity search → Top 50 → AI ranking
 *    
 * 3. CACHING:
 *    - Cache common queries (Redis)
 *    - Cache embeddings
 *    
 * 4. DATABASE INDEXING:
 *    - Full-text search index (PostgreSQL, Elasticsearch)
 *    - Category/location indices
 * 
 * Cost comparison (10k businesses):
 * - Current: Send 50 candidates to AI = ~500 tokens = $0.001 per search
 * - Naive: Send all 10k = ~100k tokens = $0.10+ per search ❌
 * 
 * =====================================================
 */
