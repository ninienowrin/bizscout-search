# 🤖 AI Search Setup Guide

## Option 1: OpenAI (Recommended for Production)

### Get Free API Key ($5 Free Credits)

1. **Sign up** at https://platform.openai.com/signup
2. **Verify your email**
3. **Go to API Keys**: https://platform.openai.com/api-keys
4. **Click "Create new secret key"**
5. **Copy the key** (starts with `sk-...`)

### Add to Your Project

Create `.env.local` in project root:

```bash
OPENAI_API_KEY=sk-your-key-here
```

### Update AI Search Route

Replace `/src/app/api/search/ai/route.ts` with real OpenAI:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { mockBusinesses } from '@/data/mockBusinesses';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();
    
    // Use OpenAI to understand the query
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a business search assistant. Extract search criteria from user queries."
        },
        {
          role: "user",
          content: `Extract search criteria from: "${query}". Return JSON with: category, priceRange, location, features.`
        }
      ],
      temperature: 0.3,
    });
    
    // Parse AI response and filter businesses
    const criteria = JSON.parse(completion.choices[0].message.content || '{}');
    const results = filterBusinesses(mockBusinesses, criteria);
    
    return NextResponse.json({
      results,
      total: results.length,
      query,
      isAiSearch: true
    });
  } catch (error) {
    console.error('AI Search error:', error);
    return NextResponse.json(
      { error: 'AI search failed' },
      { status: 500 }
    );
  }
}
```

---

## Option 2: Groq (FREE & FASTER!)

### Why Groq?
- ✅ **Completely FREE**
- ✅ **Much faster than OpenAI**
- ✅ **No credit card required**
- ✅ **Same API format**

### Get Free API Key

1. **Sign up** at https://console.groq.com
2. **Go to API Keys**: https://console.groq.com/keys
3. **Create new key**
4. **Copy the key**

### Install Groq SDK

```bash
npm install groq-sdk
```

### Update AI Search Route

```typescript
import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { mockBusinesses } from '@/data/mockBusinesses';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();
    
    const completion = await groq.chat.completions.create({
      model: "mixtral-8x7b-32768", // Fast and free!
      messages: [
        {
          role: "system",
          content: "Extract business search criteria from user queries."
        },
        {
          role: "user",
          content: `From this query: "${query}", extract: category, price range, location, features as JSON.`
        }
      ],
      temperature: 0.3,
    });
    
    const criteria = JSON.parse(completion.choices[0].message.content || '{}');
    const results = filterBusinesses(mockBusinesses, criteria);
    
    return NextResponse.json({
      results,
      total: results.length,
      query,
      isAiSearch: true
    });
  } catch (error) {
    console.error('AI Search error:', error);
    return NextResponse.json(
      { error: 'AI search failed' },
      { status: 500 }
    );
  }
}
```

---

## Option 3: Current Smart Search (No API Needed)

**Your app already has intelligent search!**

The current implementation:
- ✅ Understands price keywords ("cheap", "expensive")
- ✅ Detects categories ("coffee", "automotive")
- ✅ Recognizes locations ("west coast", "south")
- ✅ Identifies features ("recurring", "mobile")
- ✅ Works offline
- ✅ Zero cost

**Perfect for demos and interviews!**

---

## Comparison

| Feature | OpenAI | Groq | Smart Search |
|---------|--------|------|--------------|
| Cost | $5 free, then paid | FREE | FREE |
| Speed | Medium | Very Fast | Instant |
| Setup | API key needed | API key needed | Works now |
| Accuracy | Excellent | Excellent | Good |
| Offline | No | No | Yes |
| Best For | Production | Development | Demos |

---

## For Your Interview

### What to Say:

**"I built a smart search algorithm that mimics AI behavior without requiring external APIs. It uses keyword scoring and intent detection to understand natural language queries. This approach:"**

1. **Works offline** - No API dependency
2. **Zero cost** - No API fees
3. **Fast** - Instant results
4. **Demonstrates understanding** - Shows I know search algorithms
5. **Easily upgradeable** - Can swap with OpenAI/Groq in minutes

**"For production, I'd integrate OpenAI or Groq for more sophisticated natural language understanding, but the current implementation is production-ready and handles most use cases effectively."**

---

## Quick Setup (5 minutes)

### If you want to add real AI:

1. **Get Groq key** (free): https://console.groq.com/keys

2. **Install SDK**:
```bash
cd "/home/shahazadi/full stack prep/bizscout-search"
npm install groq-sdk
```

3. **Create `.env.local`**:
```bash
GROQ_API_KEY=your_key_here
```

4. **Update the AI route** (I can do this for you if you want!)

---

## Pro Tip for Interview

**Show both approaches:**

1. **Demo the current smart search** - "This works without any API"
2. **Explain the architecture** - "It's designed to easily integrate real AI"
3. **Show the code** - "Here's where I'd plug in OpenAI/Groq"

This demonstrates:
- ✅ Problem-solving (built a working solution)
- ✅ Architecture skills (designed for extensibility)
- ✅ Cost awareness (no unnecessary API costs)
- ✅ Production thinking (works without external dependencies)

---

## Need Help?

**Want me to integrate real AI?** Just ask and I'll:
1. Set up Groq (free)
2. Update the code
3. Test it works
4. Update the documentation

**For now, your smart search is interview-ready!** 🚀

