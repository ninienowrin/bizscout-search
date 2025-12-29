# 🎓 Complete Learning Guide - Node.js, TypeScript & Full Stack

This guide explains all the concepts used in this project, perfect for your BizScout interview!

---

## 📚 Table of Contents

1. [TypeScript Fundamentals](#typescript-fundamentals)
2. [Node.js Basics](#nodejs-basics)
3. [React with TypeScript](#react-with-typescript)
4. [Next.js App Router](#nextjs-app-router)
5. [API Routes (Backend)](#api-routes-backend)
6. [Testing with Jest](#testing-with-jest)
7. [Common Interview Questions](#common-interview-questions)

---

## TypeScript Fundamentals

### What is TypeScript?
TypeScript is JavaScript with **type annotations**. It catches errors at compile-time instead of runtime.

### Basic Types

```typescript
// Primitives
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;

// Arrays
let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["Alice", "Bob"];

// Objects
let user: { name: string; age: number } = {
  name: "John",
  age: 30
};
```

### Interfaces vs Types

```typescript
// Interface - for object shapes
interface User {
  id: string;
  name: string;
  email?: string; // Optional property
}

// Type - more flexible, can be primitives, unions, etc.
type Status = 'active' | 'inactive'; // Union type
type ID = string | number;

// Both work for objects, but interfaces are preferred for objects
```

### Enums

```typescript
// Enum - fixed set of values
enum BusinessCategory {
  RETAIL = 'retail',
  FOOD = 'food',
  SERVICES = 'services'
}

// Usage
let category: BusinessCategory = BusinessCategory.RETAIL;
```

### Union Types

```typescript
// A value can be one of several types
type Price = number | 'Private';

let price1: Price = 50000;
let price2: Price = 'Private';
```

### Generic Types

```typescript
// Generic function - works with any type
function getFirstItem<T>(array: T[]): T | undefined {
  return array[0];
}

const firstNumber = getFirstItem([1, 2, 3]); // number
const firstName = getFirstItem(['a', 'b']); // string
```

### Why TypeScript?
✅ Catches bugs before runtime  
✅ Better IDE autocomplete  
✅ Self-documenting code  
✅ Easier refactoring  
✅ Better team collaboration  

---

## Node.js Basics

### What is Node.js?
Node.js is **JavaScript running on the server** (not in the browser). It uses Chrome's V8 engine.

### Key Concepts

#### 1. **Modules**
```typescript
// Exporting (file: utils.ts)
export function formatCurrency(amount: number) {
  return `$${amount}`;
}

// Importing (file: app.ts)
import { formatCurrency } from './utils';
```

#### 2. **Async/Await**
```typescript
// Asynchronous operations (network requests, file I/O)
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}
```

#### 3. **Environment Variables**
```typescript
// Access environment variables
const apiKey = process.env.OPENAI_API_KEY;
const port = process.env.PORT || 3000;
```

#### 4. **File System (not used in this project, but important)**
```typescript
import fs from 'fs/promises';

// Read file
const content = await fs.readFile('file.txt', 'utf-8');

// Write file
await fs.writeFile('output.txt', 'Hello World');
```

### Node.js vs Browser JavaScript

| Feature | Browser | Node.js |
|---------|---------|---------|
| Purpose | User interfaces | Server logic |
| APIs | DOM, window | fs, http, path |
| Modules | ES6 imports | CommonJS or ES6 |
| Globals | window, document | process, global |

---

## React with TypeScript

### Functional Components

```typescript
// Component with props
interface ButtonProps {
  text: string;
  onClick: () => void;
  disabled?: boolean;
}

function Button({ text, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {text}
    </button>
  );
}
```

### Hooks

#### useState - Component State
```typescript
import { useState } from 'react';

function Counter() {
  // State: value that can change
  const [count, setCount] = useState<number>(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

#### useEffect - Side Effects
```typescript
import { useEffect } from 'react';

function DataLoader() {
  const [data, setData] = useState(null);
  
  // Runs after component mounts
  useEffect(() => {
    async function loadData() {
      const response = await fetch('/api/data');
      const json = await response.json();
      setData(json);
    }
    
    loadData();
  }, []); // Empty array = run once on mount
  
  return <div>{data ? 'Loaded!' : 'Loading...'}</div>;
}
```

### Event Handlers

```typescript
// Form submission
const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault(); // Prevent page reload
  // Handle form data
};

// Input change
const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;
  // Update state
};

// Button click
const handleClick = () => {
  // Do something
};
```

### Conditional Rendering

```typescript
function Greeting({ isLoggedIn }: { isLoggedIn: boolean }) {
  // Using ternary
  return <div>{isLoggedIn ? 'Welcome back!' : 'Please log in'}</div>;
  
  // Using && (short-circuit)
  return <div>{isLoggedIn && <UserMenu />}</div>;
  
  // Using if/else
  if (isLoggedIn) {
    return <div>Welcome back!</div>;
  }
  return <div>Please log in</div>;
}
```

### List Rendering

```typescript
function BusinessList({ businesses }: { businesses: Business[] }) {
  return (
    <div>
      {businesses.map((business) => (
        <BusinessCard 
          key={business.id}  // Key is required!
          business={business} 
        />
      ))}
    </div>
  );
}
```

---

## Next.js App Router

### What is Next.js?
Next.js is a **React framework** that adds:
- Server-side rendering (SSR)
- File-based routing
- API routes (backend)
- Automatic code splitting
- Image optimization

### File Structure

```
app/
├── page.tsx          → / (home page)
├── layout.tsx        → Root layout (wraps all pages)
├── about/
│   └── page.tsx      → /about
└── api/
    └── search/
        └── route.ts  → /api/search (backend API)
```

### Server vs Client Components

```typescript
// SERVER COMPONENT (default)
// - Runs on server
// - Can access database directly
// - No useState, useEffect, onClick
async function ServerComponent() {
  const data = await fetchFromDatabase();
  return <div>{data}</div>;
}

// CLIENT COMPONENT
// - Runs in browser
// - Can use hooks and interactivity
'use client';
import { useState } from 'react';

function ClientComponent() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### When to Use Each?

| Use Server Component | Use Client Component |
|---------------------|---------------------|
| Fetch data | User interactions |
| Access backend | useState, useEffect |
| Keep sensitive data | Browser APIs |
| Reduce bundle size | Event handlers |

---

## API Routes (Backend)

### Creating an API Route

```typescript
// app/api/hello/route.ts
import { NextRequest, NextResponse } from 'next/server';

// GET request
export async function GET(request: NextRequest) {
  return NextResponse.json({ message: 'Hello!' });
}

// POST request
export async function POST(request: NextRequest) {
  const body = await request.json();
  
  // Process data
  const result = processData(body);
  
  return NextResponse.json(result, { status: 200 });
}
```

### Query Parameters

```typescript
// GET /api/search?q=coffee&location=denver
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q'); // "coffee"
  const location = searchParams.get('location'); // "denver"
  
  // Use parameters
  const results = search(query, location);
  
  return NextResponse.json(results);
}
```

### Request Body (POST)

```typescript
// POST /api/create
export async function POST(request: NextRequest) {
  const body = await request.json();
  
  // Validate
  if (!body.name) {
    return NextResponse.json(
      { error: 'Name is required' },
      { status: 400 }
    );
  }
  
  // Process
  const result = await createItem(body);
  
  return NextResponse.json(result, { status: 201 });
}
```

### Error Handling

```typescript
export async function GET(request: NextRequest) {
  try {
    const data = await fetchData();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

### HTTP Status Codes

| Code | Meaning | When to Use |
|------|---------|-------------|
| 200 | OK | Successful GET/PUT/PATCH |
| 201 | Created | Successful POST |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Not logged in |
| 403 | Forbidden | No permission |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Something broke |

---

## Testing with Jest

### Why Test?
✅ Catch bugs early  
✅ Prevent regressions  
✅ Document behavior  
✅ Refactor with confidence  

### Test Structure

```typescript
describe('Component or Function Name', () => {
  it('should do something specific', () => {
    // Arrange - Set up test data
    const input = 'test';
    
    // Act - Perform action
    const result = myFunction(input);
    
    // Assert - Check result
    expect(result).toBe('expected');
  });
});
```

### Testing React Components

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('renders with text', () => {
    render(<Button text="Click me" onClick={() => {}} />);
    
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
  
  it('calls onClick when clicked', () => {
    const handleClick = jest.fn(); // Mock function
    render(<Button text="Click" onClick={handleClick} />);
    
    const button = screen.getByText('Click');
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Common Matchers

```typescript
// Equality
expect(value).toBe(5);
expect(value).toEqual({ name: 'John' });

// Truthiness
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();
expect(value).toBeUndefined();

// Numbers
expect(value).toBeGreaterThan(3);
expect(value).toBeLessThan(10);

// Strings
expect(value).toMatch(/pattern/);

// Arrays
expect(array).toContain('item');
expect(array).toHaveLength(3);

// Functions
expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledWith('arg');
```

---

## Common Interview Questions

### TypeScript Questions

**Q: What's the difference between `interface` and `type`?**
A: Both define object shapes, but:
- `interface` can be extended and merged
- `type` can represent unions, primitives, and is more flexible
- Use `interface` for objects, `type` for everything else

**Q: What are generics?**
A: Generics let you write reusable code that works with multiple types:
```typescript
function identity<T>(arg: T): T {
  return arg;
}
```

### Node.js Questions

**Q: What is the event loop?**
A: Node.js is single-threaded but handles async operations through the event loop. It processes callbacks when async operations complete.

**Q: What's the difference between `async/await` and promises?**
A: `async/await` is syntactic sugar over promises, making async code look synchronous:
```typescript
// Promises
fetch('/api').then(res => res.json()).then(data => console.log(data));

// Async/await (cleaner)
const res = await fetch('/api');
const data = await res.json();
console.log(data);
```

### React Questions

**Q: What is the virtual DOM?**
A: React creates a lightweight copy of the DOM in memory. When state changes, React compares the virtual DOM to the real DOM and only updates what changed.

**Q: What are hooks?**
A: Hooks let you use state and lifecycle features in functional components:
- `useState` - component state
- `useEffect` - side effects
- `useContext` - context API
- `useCallback` - memoized callbacks
- `useMemo` - memoized values

**Q: What's the difference between controlled and uncontrolled components?**
A:
- **Controlled**: React controls the input value via state
- **Uncontrolled**: DOM controls the value (use refs)

```typescript
// Controlled
const [value, setValue] = useState('');
<input value={value} onChange={e => setValue(e.target.value)} />

// Uncontrolled
const inputRef = useRef<HTMLInputElement>(null);
<input ref={inputRef} />
```

### Next.js Questions

**Q: What's the difference between SSR and CSR?**
A:
- **SSR (Server-Side Rendering)**: HTML generated on server, sent to browser
- **CSR (Client-Side Rendering)**: JavaScript renders HTML in browser
- Next.js supports both!

**Q: What are API routes?**
A: Server-side functions in Next.js that handle HTTP requests. They run on Node.js and can access databases, external APIs, etc.

### Testing Questions

**Q: What is TDD?**
A: Test-Driven Development - write tests before code:
1. Write failing test
2. Write minimal code to pass
3. Refactor
4. Repeat

**Q: What's the difference between unit and integration tests?**
A:
- **Unit**: Test individual functions/components in isolation
- **Integration**: Test how multiple parts work together
- **E2E**: Test entire user flows

---

## 🎯 Interview Preparation Checklist

Before your interview, make sure you can explain:

- [ ] TypeScript types, interfaces, and generics
- [ ] How Node.js differs from browser JavaScript
- [ ] React hooks (useState, useEffect)
- [ ] Next.js App Router and file structure
- [ ] API routes and HTTP methods
- [ ] How to test React components
- [ ] Async/await and promises
- [ ] Server vs Client components
- [ ] RESTful API design principles
- [ ] Error handling strategies

---

## 🚀 Practice Exercises

1. **Add a new filter** - Add "year established" range filter
2. **Create a new API route** - `/api/business/:id` to get single business
3. **Write more tests** - Test the FilterSidebar component
4. **Add authentication** - Implement login/logout (NextAuth.js)
5. **Connect a database** - Replace mock data with PostgreSQL

---

## 📖 Additional Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Node.js Guides](https://nodejs.org/en/docs/guides/)
- [Jest Documentation](https://jestjs.io/docs/getting-started)

---

**Good luck with your BizScout interview! 🎉**

Remember: It's okay to not know everything. Show your problem-solving process and willingness to learn!

