# 🤖 OpenRouter Setup - 2 Minutes

## What is OpenRouter?
OpenRouter gives you access to **every AI model** (GPT-4, Claude, Llama, etc.) through one API. It's cheaper than OpenAI and has free credits!

---

## ⚡ Quick Setup

### Step 1: Get API Key (30 seconds)
1. Go to https://openrouter.ai/keys
2. Sign up (free)
3. Create API key
4. Copy the key (starts with `sk-or-...`)

### Step 2: Add to Project (10 seconds)
Open `.env.local` in your project and add:

```bash
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

### Step 3: Restart Server (5 seconds)
```bash
# Stop current server (Ctrl+C)
# Start again
npm run dev
```

**That's it!** Your AI search now uses OpenRouter! 🎉

---

## 🧪 Test It

1. Open http://localhost:3000
2. Toggle "Search with AI" ON
3. Try: *"Show me every laundromat that has 200K in annual revenue"*
4. Or: *"Find me an affordable coffee shop in Colorado"*

---

## 💡 How It Works

When AI is enabled:
1. **Your query** → Goes to OpenRouter
2. **OpenRouter** → Uses Claude/GPT to understand your request
3. **Returns** → Extracts: price range, category, location, features
4. **Filters** → Shows matching businesses

---

## 🆓 Cost

- **Free credits** included
- **Pay-as-you-go** after that
- **Much cheaper** than direct OpenAI
- **Typical search**: $0.001 - $0.01 per query

---

## 🔧 Change AI Model

Want to use a different model? Edit `src/app/api/search/ai/route.ts`:

```typescript
model: 'anthropic/claude-3.5-sonnet', // Current
// OR
model: 'openai/gpt-4',
model: 'meta-llama/llama-3.1-70b',
model: 'google/gemini-pro',
```

All available at: https://openrouter.ai/models

---

## 🚨 Troubleshooting

**Not working?**
1. Check `.env.local` has your key
2. Restart the dev server
3. Look at terminal for errors
4. Fallback: Works without API key (uses smart search)

**Still issues?**
- The app automatically falls back to smart search if API fails
- Your app works perfectly even without OpenRouter!

---

## ✅ What You Have Now

✅ **60+ business listings**  
✅ **Clean UI** (matches BizScout exactly)  
✅ **AI search** with OpenRouter  
✅ **Smart fallback** (works without API)  
✅ **Toggle switch** for AI on/off  
✅ **Production-ready**  

---

**Your app is ready for the interview!** 🚀

Just add your OpenRouter key and you're set!

