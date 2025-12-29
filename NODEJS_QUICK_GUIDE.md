# 🚀 Node.js Quick Reference - Interview Cheat Sheet

## What is Node.js?

**Simple Answer**: JavaScript running on a server (not in a browser)

**Technical Answer**: Node.js is a JavaScript runtime built on Chrome's V8 engine that executes JavaScript code outside of a browser, enabling server-side development.

---

## 🔑 Key Concepts

### 1. Runtime Environment

```
Browser JavaScript          Node.js JavaScript
├── window object          ├── global object
├── document (DOM)         ├── process object
├── fetch API              ├── fs (file system)
└── localStorage           └── http module
```

### 2. Modules System

**CommonJS (older)**
```javascript
// Exporting
module.exports = { myFunction };

// Importing
const { myFunction } = require('./myModule');
```

**ES Modules (modern - what we use)**
```typescript
// Exporting
export function myFunction() { }
export default MyClass;

// Importing
import { myFunction } from './myModule';
import MyClass from './MyClass';
```

### 3. Asynchronous Programming

**Why it matters**: Node.js is single-threaded but handles many operations concurrently

**Callbacks (old way)**
```javascript
fs.readFile('file.txt', (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

**Promises (better)**
```javascript
fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

**Async/Await (best - what we use)**
```typescript
async function getData() {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}
```

### 4. The Event Loop

```
┌───────────────────────────┐
│        Call Stack         │  ← Executes code
└───────────────────────────┘
            ↓
┌───────────────────────────┐
│      Web APIs / Node      │  ← Handles async operations
│   (setTimeout, fetch)     │
└───────────────────────────┘
            ↓
┌───────────────────────────┐
│      Callback Queue       │  ← Waits for call stack
└───────────────────────────┘
            ↓
┌───────────────────────────┐
│       Event Loop          │  ← Moves callbacks to stack
└───────────────────────────┘
```

**What this means**: Node.js can handle multiple operations without blocking

---

## 📦 Core Node.js Modules

### Process
```typescript
// Environment variables
const apiKey = process.env.API_KEY;

// Current directory
const cwd = process.cwd();

// Exit process
process.exit(0);

// Command line arguments
const args = process.argv;
```

### File System (fs)
```typescript
import fs from 'fs/promises';

// Read file
const content = await fs.readFile('file.txt', 'utf-8');

// Write file
await fs.writeFile('output.txt', 'Hello World');

// Check if exists
const exists = await fs.access('file.txt')
  .then(() => true)
  .catch(() => false);
```

### Path
```typescript
import path from 'path';

// Join paths
const fullPath = path.join(__dirname, 'files', 'data.json');

// Get extension
const ext = path.extname('file.txt'); // '.txt'

// Get filename
const name = path.basename('/path/to/file.txt'); // 'file.txt'
```

### HTTP (built-in server)
```typescript
import http from 'http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World');
});

server.listen(3000);
```

---

## 🌐 HTTP in Node.js

### Request Methods

| Method | Purpose | Example |
|--------|---------|---------|
| GET | Retrieve data | Get list of businesses |
| POST | Create data | Create new business |
| PUT | Update (full) | Replace entire business |
| PATCH | Update (partial) | Update business name |
| DELETE | Remove data | Delete business |

### Status Codes (memorize these!)

| Code | Meaning | When to Use |
|------|---------|-------------|
| 200 | OK | Successful request |
| 201 | Created | Successfully created resource |
| 400 | Bad Request | Invalid input from client |
| 401 | Unauthorized | Not authenticated |
| 403 | Forbidden | Authenticated but no permission |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Something broke on server |

### In Next.js API Routes

```typescript
import { NextRequest, NextResponse } from 'next/server';

// GET /api/items
export async function GET(request: NextRequest) {
  // Get query parameters
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get('id');
  
  // Fetch data
  const items = await fetchItems(id);
  
  // Return JSON
  return NextResponse.json(items, { status: 200 });
}

// POST /api/items
export async function POST(request: NextRequest) {
  // Get request body
  const body = await request.json();
  
  // Validate
  if (!body.name) {
    return NextResponse.json(
      { error: 'Name required' },
      { status: 400 }
    );
  }
  
  // Create item
  const item = await createItem(body);
  
  // Return created item
  return NextResponse.json(item, { status: 201 });
}
```

---

## 🔐 Environment Variables

### Why Use Them?
- Keep secrets out of code
- Different configs for dev/prod
- Security best practice

### How to Use

**Create `.env.local`**
```bash
DATABASE_URL=postgresql://localhost:5432/mydb
API_KEY=secret_key_here
NODE_ENV=development
```

**Access in Code**
```typescript
const dbUrl = process.env.DATABASE_URL;
const apiKey = process.env.API_KEY;
const isDev = process.env.NODE_ENV === 'development';
```

**Never commit `.env.local`!** (add to `.gitignore`)

---

## 📊 Common Patterns

### 1. Error Handling

```typescript
// Always use try/catch with async
async function fetchData() {
  try {
    const data = await someAsyncOperation();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error; // or handle gracefully
  }
}
```

### 2. Middleware Pattern

```typescript
// Function that processes request before handler
function authMiddleware(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next(); // Continue to next handler
}
```

### 3. Promise.all (parallel operations)

```typescript
// Run multiple async operations in parallel
const [users, posts, comments] = await Promise.all([
  fetchUsers(),
  fetchPosts(),
  fetchComments()
]);
```

### 4. Streaming (for large data)

```typescript
import { Readable } from 'stream';

// Stream large file instead of loading all at once
const stream = fs.createReadStream('large-file.txt');
stream.on('data', (chunk) => {
  console.log('Received chunk:', chunk);
});
```

---

## 🎯 Interview Questions & Answers

### Q: What is Node.js?
**A**: "Node.js is a JavaScript runtime that allows us to run JavaScript on the server. It's built on Chrome's V8 engine and uses an event-driven, non-blocking I/O model, making it efficient for handling concurrent operations."

### Q: Is Node.js single-threaded?
**A**: "Yes, Node.js runs on a single thread, but it uses an event loop to handle asynchronous operations efficiently. This allows it to handle thousands of concurrent connections without creating new threads for each one."

### Q: What's the difference between Node.js and JavaScript?
**A**: "JavaScript is the language. Node.js is a runtime environment that executes JavaScript outside the browser. Node.js includes additional APIs for file system access, networking, and other server-side operations that aren't available in browsers."

### Q: What is npm?
**A**: "npm (Node Package Manager) is the default package manager for Node.js. It allows us to install, share, and manage dependencies in our projects. It's like an app store for JavaScript libraries."

### Q: Explain the event loop
**A**: "The event loop is how Node.js handles asynchronous operations. It continuously checks if the call stack is empty, and if so, takes callbacks from the callback queue and executes them. This allows Node.js to be non-blocking despite being single-threaded."

### Q: What are callbacks?
**A**: "Callbacks are functions passed as arguments to other functions, to be executed later when an async operation completes. Modern Node.js prefers Promises and async/await over callbacks to avoid 'callback hell'."

### Q: What's the difference between require() and import?
**A**: 
- `require()` is CommonJS (older, synchronous)
- `import` is ES6 modules (modern, can be async)
- Next.js and modern Node.js use ES6 imports

### Q: How do you handle errors in Node.js?
**A**: "I use try/catch blocks for async/await code, .catch() for promises, and error-first callbacks for older code. For API routes, I return appropriate HTTP status codes (400 for client errors, 500 for server errors)."

### Q: What is middleware?
**A**: "Middleware are functions that execute during the request-response cycle. They can modify the request, perform authentication, logging, or error handling before the request reaches the final handler."

### Q: How would you improve Node.js performance?
**A**:
- Use caching (Redis)
- Implement connection pooling
- Use clustering for multi-core CPUs
- Optimize database queries
- Use CDN for static assets
- Implement pagination
- Use compression
- Profile and fix bottlenecks

---

## 🛠️ Practical Examples from Your Project

### 1. API Route (Node.js)
```typescript
// This runs on Node.js server
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q');
  const results = mockBusinesses.filter(b => 
    b.name.includes(query)
  );
  return NextResponse.json(results);
}
```

### 2. Async Data Fetching
```typescript
// Client-side fetch to Node.js API
const handleSearch = async (query: string) => {
  const response = await fetch(`/api/search?q=${query}`);
  const data = await response.json();
  setBusinesses(data.results);
};
```

### 3. Error Handling
```typescript
try {
  const response = await fetch('/api/search');
  if (!response.ok) {
    throw new Error('Search failed');
  }
  const data = await response.json();
} catch (error) {
  console.error('Error:', error);
  setError('Failed to load businesses');
}
```

---

## 📚 Key Takeaways

1. **Node.js = JavaScript on the server**
2. **Single-threaded but non-blocking** (event loop)
3. **Use async/await** for cleaner async code
4. **Environment variables** for configuration
5. **Error handling** is critical
6. **HTTP methods** and status codes matter
7. **Modules** organize code
8. **npm** manages dependencies

---

## 🎓 Study Priority

**Must Know** (5 min before interview):
- What is Node.js
- Async/await basics
- HTTP methods and status codes
- Environment variables

**Should Know** (if you have time):
- Event loop concept
- Module systems
- Error handling patterns
- Common modules (fs, path, process)

**Nice to Know** (advanced):
- Streams
- Clustering
- Performance optimization
- Security best practices

---

## 🚀 Quick Demo Script

When they ask about Node.js:

1. **Show API route**: "Here's a Node.js API route in Next.js..."
2. **Explain async**: "I use async/await to handle asynchronous operations..."
3. **Show error handling**: "I wrap everything in try/catch..."
4. **Mention environment**: "In production, I'd use environment variables for sensitive data..."

---

## 💡 Pro Tips

1. **Don't memorize everything** - understand concepts
2. **It's okay to say** "I'd need to look that up"
3. **Show you can learn** - more important than knowing everything
4. **Relate to your project** - use concrete examples
5. **Ask clarifying questions** - shows you think critically

---

**You've got this! Node.js is just JavaScript on the server. You already know JavaScript!** 🎉

---

## 🔗 Quick Links

- [Node.js Docs](https://nodejs.org/docs)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [MDN Async/Await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)

