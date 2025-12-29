# BizScout Search - Full Stack Interview Project

A modern business marketplace search application built with the exact tech stack required for the BizScout Full Stack Developer position.

![Tech Stack](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![React](https://img.shields.io/badge/React-19-61dafb)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8)
![Jest](https://img.shields.io/badge/Jest-30-c21325)

## 🎯 Project Overview

This project demonstrates:
- **Full Stack Development** with Next.js App Router
- **TypeScript** throughout (types, interfaces, generics)
- **Node.js API Routes** for backend logic
- **React Components** with modern hooks
- **TailwindCSS** for responsive, beautiful UI
- **Test Driven Development** with Jest & React Testing Library
- **RESTful API Design** (GET, POST endpoints)
- **Vercel-Ready Deployment** configuration

## 🚀 Features

### 1. **Premium Search Experience** ⭐
- Beautiful search bar with gradient effects
- AI-powered natural language search with visual toggle
- Real-time filtering and sorting
- Smooth animations and transitions
- Loading states with custom spinner

### 2. **Dual View Modes** 🗺️
- **Grid View**: Interactive business cards with hover effects
- **Map View**: Interactive US map with business markers and clustering
- Smooth toggle between views
- Responsive on all devices

### 3. **Interactive Business Cards** 💎
- Premium card design with hover animations
- Category-coded badges and icons
- Financial metrics with gradient backgrounds
- Favorite/unfavorite functionality
- "View Details" button on hover
- Professional typography and spacing

### 4. **Advanced Filtering** 🎯
- Enhanced sidebar with icon-based sections
- Quick filter buttons for common selections
- Price and revenue range filters
- Location search with popular tags
- Active filter counter
- Smooth slide-in animations

### 5. **Professional UI/UX** ✨
- Glass morphism effects on header
- Gradient backgrounds throughout
- Custom animations (fade, slide, scale)
- Loading and empty states
- Error handling with clear messaging
- Responsive design (mobile/tablet/desktop)
- Senior engineer-level polish

## 📁 Project Structure

```
bizscout-search/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── search/
│   │   │       ├── route.ts          # Regular search API
│   │   │       └── ai/
│   │   │           └── route.ts      # AI search API
│   │   ├── page.tsx                  # Main page (Grid/Map views)
│   │   ├── layout.tsx                # Root layout
│   │   └── globals.css               # Global styles + animations
│   ├── components/
│   │   ├── SearchBar.tsx             # Premium search with AI toggle
│   │   ├── BusinessCard.tsx          # Interactive business card
│   │   ├── FilterSidebar.tsx         # Enhanced filters
│   │   ├── MapView.tsx               # NEW! Interactive map
│   │   └── __tests__/                # Component tests
│   │       ├── SearchBar.test.tsx
│   │       └── BusinessCard.test.tsx
│   ├── types/
│   │   └── business.ts               # TypeScript interfaces
│   └── data/
│       └── mockBusinesses.ts         # Mock data (12 businesses)
├── jest.config.js                    # Jest configuration
├── jest.setup.js                     # Jest setup
├── vercel.json                       # Vercel deployment config
├── OPENAI_SETUP.md                   # NEW! AI integration guide
├── UI_UPGRADE_SUMMARY.md             # NEW! UI improvements doc
└── package.json
```

## 🛠️ Tech Stack Details

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library with hooks
- **TypeScript 5** - Type safety
- **TailwindCSS 4** - Utility-first CSS
- **Heroicons** - Beautiful icons

### Backend (Node.js)
- **Next.js API Routes** - Serverless functions
- **RESTful endpoints** - GET/POST requests
- **TypeScript** - Type-safe backend code

### Testing
- **Jest 30** - Testing framework
- **React Testing Library** - Component testing
- **@testing-library/jest-dom** - DOM matchers

### Deployment
- **Vercel** - Optimized for Next.js
- **Serverless** - Auto-scaling API routes

## 🏃 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to project directory:**
```bash
cd "/home/shahazadi/full stack prep/bizscout-search"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📚 Learning Resources in Code

Every file includes educational comments explaining:
- **TypeScript concepts** (interfaces, types, generics)
- **React patterns** (hooks, state management, props)
- **Node.js fundamentals** (API routes, async/await, error handling)
- **Testing strategies** (TDD, mocking, assertions)

Look for `🎓 LEARNING:` comments throughout the codebase!

## 🧪 Testing Approach (TDD)

The project demonstrates Test Driven Development:

1. **Component Tests** - Testing React components
2. **User Interaction Tests** - Simulating clicks, typing
3. **API Tests** - Testing backend routes (can be extended)
4. **Integration Tests** - Full flow testing

Example test structure:
```typescript
describe('Component Name', () => {
  it('should do something specific', () => {
    // Arrange: Set up test data
    // Act: Perform action
    // Assert: Check results
  });
});
```

## 🚀 Deployment to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push code to GitHub
2. Import repository in Vercel dashboard
3. Deploy automatically

### Environment Variables (Optional)
Add to Vercel dashboard for AI search:
```
OPENAI_API_KEY=your_key_here
```

## 🎨 Design Decisions

### Why These Choices?

1. **Next.js App Router** - Modern, server-first approach
2. **TypeScript** - Type safety prevents bugs
3. **TailwindCSS** - Rapid UI development
4. **Component Architecture** - Reusable, maintainable
5. **Mock Data** - No database needed for demo
6. **Smart AI Search** - Works without OpenAI API key

## 📖 Key Concepts Demonstrated

### TypeScript
- Interfaces and Types
- Enums for constants
- Generic types
- Union types (`number | 'Private'`)
- Type guards

### React
- Functional components
- useState, useEffect hooks
- Props and prop types
- Event handlers
- Conditional rendering
- List rendering with keys

### Node.js
- API route handlers
- Request/Response objects
- Query parameters
- JSON parsing
- Error handling
- Async/await patterns

### Testing
- Component rendering tests
- User interaction tests
- Mock functions
- Assertions
- Test coverage

## 🔥 Interview Talking Points

When discussing this project:

1. **Architecture**: Explain the separation of concerns (components, types, data, API)
2. **TypeScript**: Discuss type safety benefits and how it prevents bugs
3. **Testing**: Explain TDD approach and why tests matter
4. **Performance**: Discuss Next.js optimizations (SSR, code splitting)
5. **Scalability**: How you'd add database, authentication, real AI
6. **Best Practices**: Clean code, comments, error handling

## 🚧 Future Enhancements

To make this production-ready:

- [ ] Add PostgreSQL/MongoDB database
- [ ] Implement user authentication (NextAuth.js)
- [ ] Real OpenAI integration
- [ ] Image uploads for businesses
- [ ] Favorites persistence
- [ ] Email notifications
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] API rate limiting
- [ ] Caching strategy (Redis)
- [ ] CI/CD pipeline
- [ ] E2E tests (Playwright)

## 📝 Notes for Interview

**What I learned building this:**
- Next.js 16 App Router patterns
- TypeScript with React best practices
- API route design in Node.js
- Component testing strategies
- Responsive design with Tailwind
- State management patterns

**Challenges solved:**
- Type-safe API responses
- Smart search algorithm without AI
- Responsive filter sidebar
- Currency formatting
- Test setup with Next.js 16

## 🤝 Interview Questions I Can Answer

- How does Next.js App Router work?
- What's the difference between Server and Client Components?
- How do you implement API routes in Next.js?
- What are the benefits of TypeScript?
- How do you test React components?
- What's your approach to responsive design?
- How would you scale this application?
- What security considerations are important?

## 📞 Contact

Built by: [Your Name]
For: BizScout Full Stack Developer Interview
Date: December 2025

---

**Ready to discuss this project in detail during the interview!** 🚀
