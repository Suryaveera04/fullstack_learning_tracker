import { useState, useEffect, useCallback, useMemo } from "react";
import {
  CheckCircle2, Circle, ChevronDown, ChevronRight, Play, Code2,
  BookOpen, Zap, Database, Server, Globe, BarChart3, Clock,
  Flame, Trophy, Star, Target, Coffee, Terminal, Monitor,
  Package, Shield, Activity, Menu, X, ExternalLink, Video,
  FileCode, Award, TrendingUp, Layers, GitBranch, Lock,
  RefreshCw, Box, Cpu, Smartphone, ChevronUp, Search, Filter
} from "lucide-react";

// ─── FULL 12-WEEK CURRICULUM DATA ──────────────────────────────────────────
const CURRICULUM = [
  {
    week: 1, weekTitle: "Frontend Foundations: HTML5, CSS & DOM",
    days: [
      {
        id:"w1d1", day:1, title:"HTML5 Semantic Architecture & Accessibility",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/playlist?list=PLillGF-RfqbZTASqIqdvm1R5mLrQq79CU",
        videoTitle:"HTML5 Full Course — Traversy Media",
        tasks:[
          {hour:1,label:"Theory",desc:"HTML5 semantic elements, ARIA roles, document outline, accessibility tree"},
          {hour:2,label:"Code Lab",desc:"Build a fully semantic portfolio page: header, nav, main, article, aside, figure, footer"},
          {hour:3,label:"Debug & Audit",desc:"W3C Validator, axe accessibility audit, fix all violations"}
        ],
        practiceTask:"Build a blog post page using ONLY semantic HTML. Include: header, nav, main, article, aside, section, figure, footer. Must pass axe audit with zero errors.",
        referenceNotes:`<!-- SEMANTIC HTML5 CHEATSHEET -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>App</title>
</head>
<body>
  <header role="banner">
    <nav aria-label="Main Navigation">
      <ul>
        <li><a href="#home">Home</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <article>
      <section aria-labelledby="sec-title">
        <h2 id="sec-title">Section Title</h2>
        <figure>
          <img src="img.jpg" alt="Descriptive text" loading="lazy" />
          <figcaption>Caption text</figcaption>
        </figure>
      </section>
      <aside>Related content sidebar</aside>
    </article>
  </main>
  <footer>
    <address>Contact info</address>
  </footer>
</body>
</html>

<!-- KEY HTML5 ELEMENTS -->
<!-- <details>/<summary>  — Native accordion -->
<!-- <dialog>             — Native modal overlay -->
<!-- <template>           — Inert HTML fragments -->
<!-- <picture>+<source>   — Responsive images -->
<!-- data-* attributes    — Custom data storage -->
<!-- <progress>/<meter>   — Semantic progress/range -->`
      },
      {
        id:"w1d2", day:2, title:"CSS Grid & Flexbox Layout Mastery",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=jV8B24rSN5o",
        videoTitle:"CSS Grid Crash Course — Traversy Media",
        tasks:[
          {hour:1,label:"Theory",desc:"CSS Grid explicit/implicit, fr units, auto-fit vs auto-fill, grid-template-areas, subgrid"},
          {hour:2,label:"Code Lab",desc:"Recreate a responsive dashboard layout using only Grid + Flexbox. Three breakpoints."},
          {hour:3,label:"Debug & Review",desc:"Test across 320px/768px/1440px, fix overflows, add print stylesheet, check paint cost"}
        ],
        practiceTask:"Replicate GitHub's profile page layout using CSS Grid and Flexbox. Must be responsive at 320px, 768px, 1024px. No frameworks allowed.",
        referenceNotes:`/* CSS GRID & FLEXBOX CHEATSHEET */

/* Grid — dashboard layout */
.layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  grid-template-rows: 60px 1fr auto;
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
  min-height: 100vh;
}
.sidebar { grid-area: sidebar; }
.header  { grid-area: header; }
.main    { grid-area: main; }

/* Auto-responsive card grid */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

/* Flexbox patterns */
.flex-center  { display:flex; align-items:center; justify-content:center; }
.flex-between { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; }
.flex-col     { display:flex; flex-direction:column; }

/* Mobile-first responsive */
@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
    grid-template-areas: "header" "main" "footer";
  }
  .sidebar { display: none; }
}`
      },
      {
        id:"w1d3", day:3, title:"CSS Custom Properties, Animations & Transitions",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=Qn-8rSFGDuI",
        videoTitle:"CSS Animations Masterclass — Kevin Powell",
        tasks:[
          {hour:1,label:"Theory",desc:"CSS variables inheritance, calc(), hsl(), animation timing functions, will-change, prefers-reduced-motion"},
          {hour:2,label:"Code Lab",desc:"Build animated card component with hover effects, loading skeleton, and smooth dark/light theme toggle"},
          {hour:3,label:"Debug & Review",desc:"DevTools FPS counter, check paint & composite layers, add prefers-reduced-motion media query"}
        ],
        practiceTask:"Create a dark/light theme switcher using CSS custom properties only. Build a loading skeleton animation. Animated progress bar. All at 60fps — verify in DevTools.",
        referenceNotes:`/* CSS CUSTOM PROPERTIES & ANIMATIONS */

:root {
  --clr-primary: #6366f1;
  --clr-bg: #ffffff;
  --clr-text: #0f172a;
  --spacing-md: 1rem;
  --radius: 0.5rem;
  --transition: 200ms ease-in-out;
}
[data-theme="dark"] {
  --clr-bg: #0f172a;
  --clr-text: #f1f5f9;
}

/* Keyframe animations */
@keyframes fadeSlideIn {
  from { opacity:0; transform:translateY(-10px); }
  to   { opacity:1; transform:translateY(0); }
}
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position:  200% 0; }
}
@keyframes spin { to { transform: rotate(360deg); } }

.card {
  animation: fadeSlideIn 0.3s ease forwards;
  transition: transform var(--transition), box-shadow var(--transition);
}
.card:hover { transform: translateY(-4px); }

/* Skeleton loading */
.skeleton {
  background: linear-gradient(90deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; }
}`
      },
      {
        id:"w1d4", day:4, title:"JavaScript ES6+ Core Patterns",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=PkZNo7MFNFg",
        videoTitle:"JavaScript Full Course — freeCodeCamp",
        tasks:[
          {hour:1,label:"Theory",desc:"Destructuring, spread/rest, optional chaining, nullish coalescing, generators, symbols, WeakMap"},
          {hour:2,label:"Code Lab",desc:"Rewrite 5 imperative functions into pure functional style. Build a custom iterator. Implement pipeline."},
          {hour:3,label:"Debug & Review",desc:"Write tests for all functions, debug edge cases, profile with console.time"}
        ],
        practiceTask:"Implement a functional pipeline: compose(fn1,fn2,fn3)(data). Use it to: filter active users → pick name+email → sort alphabetically → format as CSV string.",
        referenceNotes:`// ES6+ ESSENTIAL PATTERNS

// Destructuring
const { name, age, city = 'NYC' } = user;
const [first, , third, ...rest] = array;

// Spread & Rest
const merged = { ...defaults, ...overrides };
function sum(...nums) { return nums.reduce((a,b) => a+b, 0); }

// Optional chaining & Nullish coalescing
const city = user?.address?.city ?? 'Unknown';
const val  = obj?.method?.() ?? defaultValue;

// Array HOF patterns
const doubled  = nums.map(n => n * 2);
const evens    = nums.filter(n => n % 2 === 0);
const total    = nums.reduce((acc,n) => acc+n, 0);
const found    = nums.find(n => n > 10);
const allPass  = nums.every(n => n > 0);
const anyPass  = nums.some(n => n < 0);

// Composition
const compose = (...fns) => x => fns.reduceRight((v,f) => f(v), x);
const pipe    = (...fns) => x => fns.reduce((v,f) => f(v), x);

// Generator
function* range(start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i;
}
[...range(1,10,2)] // [1,3,5,7,9]

// WeakMap for private data
const _private = new WeakMap();
class Secure {
  constructor(secret) { _private.set(this, { secret }); }
  getSecret() { return _private.get(this).secret; }
}`
      },
      {
        id:"w1d5", day:5, title:"Async JS: Promises, Async/Await & AbortController",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=DHvZLI7Db8E",
        videoTitle:"Async JS Crash Course — Traversy Media",
        tasks:[
          {hour:1,label:"Theory",desc:"Microtask queue, Promise.all/allSettled/race/any, async error propagation, AbortController"},
          {hour:2,label:"Code Lab",desc:"Build fetch layer with retry logic, AbortController cancellation, timeout, parallel requests"},
          {hour:3,label:"Debug & Review",desc:"Test all error paths, check microtask queue order, analyze with DevTools Performance"}
        ],
        practiceTask:"Build a search autocomplete: debounce 300ms, cancel previous request via AbortController, handle race conditions, show loading/error/empty states, cache results in WeakMap.",
        referenceNotes:`// ASYNC JS CHEATSHEET

// Promise combinators
Promise.all([p1, p2, p3])        // fails if any rejects
Promise.allSettled([p1, p2])     // always resolves with statuses
Promise.race([fast, slow])       // first to settle wins
Promise.any([p1, p2])            // first to RESOLVE wins

// Async/await with full error handling
async function loadDashboard() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const [user, posts] = await Promise.all([
      fetch('/api/user', { signal: controller.signal }).then(r => r.json()),
      fetch('/api/posts', { signal: controller.signal }).then(r => r.json()),
    ]);
    return { user, posts };
  } catch(e) {
    if (e.name === 'AbortError') throw new Error('Request timed out');
    throw e;
  } finally {
    clearTimeout(timeout);
  }
}

// Retry with exponential backoff
async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try { return await fetch(url).then(r => r.json()); }
    catch(e) {
      if (i === retries - 1) throw e;
      await new Promise(r => setTimeout(r, 2 ** i * 1000));
    }
  }
}

// Debounce (returns promise)
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    return new Promise(resolve => {
      timer = setTimeout(() => resolve(fn(...args)), ms);
    });
  };
}`
      },
      {
        id:"w1d6", day:6, title:"DOM APIs: Events, Observers & Performance",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=y17RuWkWdn8",
        videoTitle:"DOM Masterclass — javascript.info",
        tasks:[
          {hour:1,label:"Theory",desc:"Event delegation, bubbling/capturing, IntersectionObserver, MutationObserver, ResizeObserver, DocumentFragment"},
          {hour:2,label:"Code Lab",desc:"Build virtual scroll list (10k items, renders only visible), lazy image loader, drag-and-drop"},
          {hour:3,label:"Debug & Review",desc:"Profile reflow/repaint in DevTools Performance, eliminate layout thrashing, measure FPS"}
        ],
        practiceTask:"Build a Trello-like kanban board with pure JS. Event delegation on columns. Cards draggable between columns. Persist state to localStorage. Must render 1000 cards at 60fps.",
        referenceNotes:`// DOM API CHEATSHEET

// Event delegation (efficient — one listener, not N)
document.querySelector('#list').addEventListener('click', e => {
  const item = e.target.closest('[data-id]');
  if (!item) return;
  handleItem(item.dataset.id);
});

// DocumentFragment (batch DOM inserts)
const frag = document.createDocumentFragment();
data.forEach(d => {
  const li = Object.assign(document.createElement('li'), { textContent: d.name });
  li.dataset.id = d.id;
  frag.appendChild(li);
});
list.appendChild(frag); // single reflow

// IntersectionObserver (lazy load)
const lazyLoad = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.src = entry.target.dataset.src;
    lazyLoad.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '200px' });
document.querySelectorAll('img[data-src]').forEach(img => lazyLoad.observe(img));

// Custom Events
element.dispatchEvent(new CustomEvent('item:selected', {
  bubbles: true, detail: { id: 42 }
}));

// Avoid layout thrashing
// BAD: reads & writes alternating (forces sync layout)
elements.forEach(el => el.style.width = el.offsetWidth + 'px');
// GOOD: batch reads then writes
const widths = elements.map(el => el.offsetWidth);
elements.forEach((el, i) => el.style.width = widths[i] + 'px');`
      },
      {
        id:"w1d7", day:7, title:"Week 1 Project: Responsive Portfolio Site",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=9OTjf0_GxWQ",
        videoTitle:"Build a Complete Responsive Website — Kevin Powell",
        tasks:[
          {hour:1,label:"Plan & Design",desc:"Wireframe layout, choose color palette, define type scale, plan component architecture"},
          {hour:2,label:"Build",desc:"Hero section, features grid, testimonials, contact form with validation, smooth scroll nav"},
          {hour:3,label:"Optimize & Deploy",desc:"Lighthouse audit (target 90+ all categories), deploy to GitHub Pages"}
        ],
        practiceTask:"Clone the Stripe.com pricing page using only HTML, CSS, and vanilla JS. Pixel-perfect. Fully responsive. Must score 90+ on all Lighthouse metrics. Deploy live.",
        referenceNotes:`/* WEEK 1 CAPSTONE CHECKLIST */

/* Performance */
/* ✅ Images: WebP with <picture> fallback */
/* ✅ Fonts: preload + font-display: swap */
/* ✅ CSS: critical inline, rest deferred */
/* ✅ JS: defer non-critical scripts */
/* ✅ LCP < 2.5s, FID < 100ms, CLS < 0.1 */

/* Accessibility */
/* ✅ Color contrast > 4.5:1 (text) */
/* ✅ Skip navigation link */
/* ✅ Focus indicators visible */
/* ✅ All images have alt text */
/* ✅ Form labels associated */
/* ✅ Keyboard navigable */

// Smooth scroll + active nav highlight
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) {
      document.querySelectorAll('nav a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + target.id);
      });
    }
  });
}, { threshold: 0.5 });
sections.forEach(s => observer.observe(s));

// Theme persistence
const savedTheme = localStorage.getItem('theme') ?? 
  (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', savedTheme);`
      }
    ]
  },
  {
    week: 2, weekTitle: "Advanced JavaScript: Patterns, TypeScript & Performance",
    days: [
      {
        id:"w2d1", day:8, title:"Closures, Scope & Functional Patterns",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=8aGhZQkoFbQ",
        videoTitle:"JS Event Loop — Philip Roberts (JSConf EU)",
        tasks:[
          {hour:1,label:"Theory",desc:"Closure memory model, IIFE, scope chain, this binding (4 rules), call/apply/bind"},
          {hour:2,label:"Code Lab",desc:"Implement: memoize, debounce, throttle, once, curry, partial application from scratch"},
          {hour:3,label:"Debug & Review",desc:"Debug classic 'this' bugs, identify closure memory leaks, write unit tests for each utility"}
        ],
        practiceTask:"Implement debounce(fn,delay), throttle(fn,limit), once(fn), curry(fn), memoize(fn) from scratch. Write comprehensive tests. Then use them to build a real-time search with debounce.",
        referenceNotes:`// CLOSURES & FUNCTIONAL PATTERNS

// Memoization
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Debounce
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Throttle
function throttle(fn, limit) {
  let lastRun = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      return fn.apply(this, args);
    }
  };
}

// Curry
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return function(...more) { return curried.apply(this, args.concat(more)); };
  };
}

// 'this' binding rules
// 1. Default:   fn()        → this = undefined (strict) / global
// 2. Implicit:  obj.fn()    → this = obj
// 3. Explicit:  fn.call(ctx)→ this = ctx
// 4. New:       new Fn()    → this = new object
// 5. Arrow:     inherits from lexical scope (no own 'this')`
      },
      {
        id:"w2d2", day:9, title:"Prototypes, Classes & Design Patterns",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=aAAS9cEuFYI",
        videoTitle:"JS Prototypes & Classes — Fireship",
        tasks:[
          {hour:1,label:"Theory",desc:"Prototype chain, Object.create vs class, private fields (#), static methods, mixins pattern"},
          {hour:2,label:"Code Lab",desc:"Build a mini state management store: EventEmitter + Store classes with private fields"},
          {hour:3,label:"Debug & Review",desc:"Inspect prototype chain in DevTools, test instanceof, benchmark class vs Object.create"}
        ],
        practiceTask:"Build a LinkedList class with private fields: append, prepend, insert(idx), remove(idx), reverse(), toArray(), fromArray(). Full test suite. Then implement an LRU Cache using it.",
        referenceNotes:`// PROTOTYPES & CLASSES

// EventEmitter (Observer pattern)
class EventEmitter {
  #listeners = new Map();
  on(event, fn) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(fn);
    return () => this.off(event, fn); // returns unsubscribe
  }
  off(event, fn) { this.#listeners.get(event)?.delete(fn); }
  emit(event, ...args) { this.#listeners.get(event)?.forEach(fn => fn(...args)); }
}

// Mixin pattern
const Serializable = Base => class extends Base {
  serialize() { return JSON.stringify(this); }
};
const Timestamped = Base => class extends Base {
  constructor(...args) { super(...args); this.createdAt = new Date(); }
};

// Compose mixins
class Model extends Serializable(Timestamped(EventEmitter)) {}

// Private fields + static
class Counter {
  #count = 0;
  static #instances = 0;
  constructor() { Counter.#instances++; }
  increment() { this.emit('change', ++this.#count); return this; }
  get value() { return this.#count; }
  static instanceCount() { return Counter.#instances; }
}`
      },
      {
        id:"w2d3", day:10, title:"TypeScript: Types, Generics & Utility Types",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=BCg4U1FzODs",
        videoTitle:"TypeScript Full Course — Fireship",
        tasks:[
          {hour:1,label:"Theory",desc:"Type inference, interfaces vs types, generics, conditional types, mapped types, template literal types"},
          {hour:2,label:"Code Lab",desc:"Type the HttpClient with full generics. Build typed event emitter. No 'any' allowed."},
          {hour:3,label:"Debug & Review",desc:"Enable strict mode, fix all errors, add TSDoc, analyze with tsc --noEmit"}
        ],
        practiceTask:"Convert your GitHub search app to TypeScript. Type all API responses with interfaces. Discriminated unions for request state. Enable strict mode. Zero 'any'. Run at TSC with zero errors.",
        referenceNotes:`// TYPESCRIPT CHEATSHEET

// Utility types
type Partial<T>  = { [K in keyof T]?: T[K] };
type Required<T> = { [K in keyof T]-?: T[K] };
type Readonly<T> = { readonly [K in keyof T]: T[K] };
type Pick<T,K extends keyof T> = { [P in K]: T[P] };
type Omit<T,K extends keyof T> = Pick<T, Exclude<keyof T,K>>;
type Record<K extends string,V> = { [P in K]: V };
type ReturnType<T extends (...args:any)=>any> = T extends (...args:any)=>infer R ? R : never;

// Discriminated unions (type-safe state)
type RequestState<T> =
  | { status:'idle' }
  | { status:'loading' }
  | { status:'success'; data:T }
  | { status:'error'; error:string };

// Generic function
async function fetchData<T>(url:string): Promise<RequestState<T>> {
  try {
    const res = await fetch(url);
    if (!res.ok) return { status:'error', error: res.statusText };
    const data = await res.json() as T;
    return { status:'success', data };
  } catch(e) {
    return { status:'error', error: String(e) };
  }
}

// Template literal types
type EventName = 'click' | 'focus' | 'blur';
type Handler = \`on\${Capitalize<EventName>}\`; // 'onClick' | 'onFocus' | 'onBlur'

// Conditional types
type IsArray<T> = T extends any[] ? true : false;
type Flatten<T> = T extends Array<infer Item> ? Item : T;`
      },
      {
        id:"w2d4", day:11, title:"Browser APIs: Storage, Workers & Performance",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=_y9oxzTGERs",
        videoTitle:"Browser Storage & Workers — javascript.info",
        tasks:[
          {hour:1,label:"Theory",desc:"localStorage/IndexedDB/Cache API comparison, Web Workers, SharedArrayBuffer, scheduler.yield"},
          {hour:2,label:"Code Lab",desc:"Move heavy data processing to Web Worker. Add progress reporting. Benchmark vs main thread."},
          {hour:3,label:"Debug & Review",desc:"Profile with DevTools, measure worker message transfer, check memory in Application tab"}
        ],
        practiceTask:"Build an offline-first notes app using IndexedDB (idb library). Add Service Worker for offline support. Sync to API when back online. Queue failed writes. Never lose data.",
        referenceNotes:`// BROWSER STORAGE CHEATSHEET

// localStorage wrapper (safe, typed)
const storage = {
  get: (key, fallback = null) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch(e) { console.warn('Storage full', e); return false; }
  },
  remove: k => localStorage.removeItem(k),
};

// Web Worker
const worker = new Worker(new URL('./worker.js', import.meta.url), { type:'module' });
worker.postMessage({ task:'process', data: largeArray });
worker.onmessage = e => updateUI(e.data);
worker.onerror = e => console.error('Worker error:', e);

// Service Worker (cache-first strategy)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached ||
      fetch(event.request).then(res => {
        const clone = res.clone();
        caches.open('v1').then(c => c.put(event.request, clone));
        return res;
      })
    )
  );
});

// scheduler.yield (avoid blocking main thread)
async function processItems(items) {
  for (const item of items) {
    if ('scheduler' in window) await scheduler.yield();
    else await new Promise(r => setTimeout(r, 0));
    processItem(item);
  }
}`
      },
      {
        id:"w2d5", day:12, title:"Module Bundlers: Vite, Webpack & Tree Shaking",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=KCrXgy8qtjM",
        videoTitle:"Vite Crash Course — Traversy Media",
        tasks:[
          {hour:1,label:"Theory",desc:"ESM vs CJS, Vite HMR, code splitting, tree shaking, lazy loading, bundle analysis"},
          {hour:2,label:"Code Lab",desc:"Set up Vite project with TypeScript, configure path aliases, analyze bundle with rollup-plugin-visualizer"},
          {hour:3,label:"Debug & Review",desc:"Analyze bundle, identify largest dependencies, apply lazy loading, achieve < 200KB gzipped"}
        ],
        practiceTask:"Set up a Vite + React + TS project. Configure: path aliases, env variables, proxy for API. Analyze bundle. Lazy-load all routes. Add bundle size CI check (fail if > 200KB gzipped).",
        referenceNotes:`// VITE CONFIGURATION

// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    visualizer({ open: true, gzipSize: true }), // bundle analysis
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react','react-dom'],
          charts: ['recharts'],
          utils: ['date-fns','lodash-es'],
        }
      }
    },
    target: 'esnext',
    minify: 'esbuild',
  },
  server: {
    proxy: { '/api': 'http://localhost:3000' }
  }
});

// Lazy loading routes
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings  = lazy(() => import('./pages/Settings'));

// Tree shaking — import only what you use
import { debounce } from 'lodash-es'; // ✅ tree-shakeable
import _ from 'lodash'; // ❌ imports everything`
      },
      {
        id:"w2d6", day:13, title:"Testing: Jest, Vitest & Testing Library",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=r5L1XRZaCR0",
        videoTitle:"React Testing Library — Traversy Media",
        tasks:[
          {hour:1,label:"Theory",desc:"Unit vs integration vs e2e, test pyramid, mocking strategies, Testing Library queries, accessibility testing"},
          {hour:2,label:"Code Lab",desc:"Write tests for: utility functions, custom hooks, components with user events, async data fetching"},
          {hour:3,label:"Debug & Review",desc:"Run coverage report, identify untested branches, set up CI threshold at 80%"}
        ],
        practiceTask:"Write comprehensive test suite for your GitHub search app: utility function tests, custom hook tests (renderHook), component integration tests, MSW for API mocking. 80%+ coverage.",
        referenceNotes:`// VITEST + TESTING LIBRARY CHEATSHEET

import { render, screen, userEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';

// Component test
describe('SearchBar', () => {
  it('calls onSearch after debounce', async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={onSearch} debounceMs={300} />);
    
    await user.type(screen.getByRole('searchbox'), 'react hooks');
    
    // Not called yet (debouncing)
    expect(onSearch).not.toHaveBeenCalled();
    
    // Wait for debounce
    await waitFor(() => expect(onSearch).toHaveBeenCalledWith('react hooks'), { timeout: 500 });
  });
});

// Mock Service Worker (API mocking)
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  http.get('/api/users', () => HttpResponse.json([{ id:1, name:'Alice' }]))
);
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// Custom hook test
import { renderHook, act } from '@testing-library/react';
it('useCounter increments correctly', () => {
  const { result } = renderHook(() => useCounter(0));
  act(() => result.current.increment());
  expect(result.current.count).toBe(1);
});`
      },
      {
        id:"w2d7", day:14, title:"Week 2 Project: TypeScript Utility Library",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=wx2693ts8YM",
        videoTitle:"Build a TypeScript Library — Matt Pocock",
        tasks:[
          {hour:1,label:"Design & Architecture",desc:"Design a typed utility library: array, object, string, async utilities with full TypeScript types"},
          {hour:2,label:"Build & Document",desc:"Implement 20+ utilities with TSDoc, publish to npm (or local pkg), generate docs with TypeDoc"},
          {hour:3,label:"Test & Release",desc:"100% test coverage with Vitest, set up semantic-release for versioning, GitHub Actions CI"}
        ],
        practiceTask:"Publish a TypeScript utility library to npm with: 20+ typed utilities (groupBy, chunk, deepClone, deepMerge, retry, timeout, etc.). 100% test coverage. Tree-shakeable. Full docs.",
        referenceNotes:`// TYPESCRIPT LIBRARY BOILERPLATE

// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "lib": ["ES2022","DOM"],
    "strict": true,
    "declaration": true,     // generate .d.ts
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "moduleResolution": "bundler",
    "exactOptionalPropertyTypes": true,
    "noUncheckedIndexedAccess": true
  }
}

// package.json
{
  "type": "module",
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    }
  },
  "sideEffects": false
}

// Example utility with types
export function groupBy<T, K extends PropertyKey>(
  array: T[],
  getKey: (item: T) => K
): Record<K, T[]> {
  return array.reduce((acc, item) => {
    const key = getKey(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {} as Record<K, T[]>);
}`
      }
    ]
  },
  {
    week: 3, weekTitle: "React: Hooks, State Management & Performance",
    days: [
      {
        id:"w3d1", day:15, title:"React Hooks Deep Dive: useState, useEffect, useRef",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=O6P86uwfdR0",
        videoTitle:"React Hooks Deep Dive — Jack Herrington",
        tasks:[
          {hour:1,label:"Theory",desc:"useState batching (React 18), useEffect cleanup, stale closures, useRef 3 use cases, lazy init"},
          {hour:2,label:"Code Lab",desc:"Build custom hooks: useLocalStorage, useFetch (with abort), useDebounce, useClickOutside"},
          {hour:3,label:"Debug & Review",desc:"Use React DevTools, find stale closures, fix missing deps with ESLint hooks plugin"}
        ],
        practiceTask:"Build a custom useAsync(fn, deps) hook: handles loading/error/data, caches results, aborts on unmount. Then build a data table using it with sorting, filtering, pagination.",
        referenceNotes:`// REACT HOOKS CHEATSHEET

// useState — always use functional update for derived state
const [count, setCount] = useState(0);
setCount(prev => prev + 1); // ✅ safe
setCount(count + 1);        // ❌ may be stale

// useEffect — cleanup is CRITICAL
useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try {
      const data = await fetch(url, { signal: controller.signal }).then(r=>r.json());
      setData(data);
    } catch(e) { if (e.name !== 'AbortError') setError(e); }
  }
  load();
  return () => controller.abort(); // cleanup
}, [url]); // deps

// useRef — 3 use cases
const domRef = useRef(null);        // 1. DOM element
const countRef = useRef(0);         // 2. Mutable value (no re-render)
const prevValue = useRef(undefined); // 3. Previous value
useEffect(() => { prevValue.current = value; }); // runs after render

// Custom hooks
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() =>
    JSON.parse(localStorage.getItem(key) ?? JSON.stringify(initial))
  );
  const set = useCallback(val => {
    setValue(val);
    localStorage.setItem(key, JSON.stringify(val));
  }, [key]);
  return [value, set];
}`
      },
      {
        id:"w3d2", day:16, title:"Advanced Hooks: useReducer, Context & useSyncExternalStore",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=qRqFn6PUDy0",
        videoTitle:"useReducer Mastery — Web Dev Simplified",
        tasks:[
          {hour:1,label:"Theory",desc:"useReducer vs useState, context re-render prevention, context splitting, useSyncExternalStore, useId"},
          {hour:2,label:"Code Lab",desc:"Build shopping cart with useReducer + Context. Split state/dispatch contexts. Add selector pattern."},
          {hour:3,label:"Debug & Review",desc:"Measure re-renders with Profiler, split contexts to fix, test with React DevTools"}
        ],
        practiceTask:"Build a multi-step form wizard using useReducer: 4 steps (personal → address → payment → review). Form state persists when going back. Validate each step. Animated transitions between steps.",
        referenceNotes:`// useReducer + CONTEXT PATTERN

// Typed reducer
type Action =
  | { type:'SET_FIELD'; field:string; value:unknown }
  | { type:'NEXT_STEP' }
  | { type:'PREV_STEP' }
  | { type:'RESET' };

function formReducer(state:State, action:Action): State {
  switch(action.type) {
    case 'SET_FIELD': return { ...state, [action.field]: action.value };
    case 'NEXT_STEP': return { ...state, step: Math.min(state.step + 1, 4) };
    case 'PREV_STEP': return { ...state, step: Math.max(state.step - 1, 1) };
    case 'RESET':     return initialState;
    default: return state;
  }
}

// Context splitting (prevent unnecessary re-renders)
const StateCtx    = createContext(null);
const DispatchCtx = createContext(null);

function Provider({ children }) {
  const [state, dispatch] = useReducer(formReducer, initialState);
  return (
    <DispatchCtx.Provider value={dispatch}>
      <StateCtx.Provider value={state}>
        {children}
      </StateCtx.Provider>
    </DispatchCtx.Provider>
  );
}

// Consuming — dispatch consumers don't re-render on state change
const dispatch = useContext(DispatchCtx); // stable reference
const state    = useContext(StateCtx);    // re-renders on change`
      },
      {
        id:"w3d3", day:17, title:"React Performance: Memo, Transitions & Virtualization",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=VYkcp-5qQ0A",
        videoTitle:"React Performance Guide — Josh Comeau",
        tasks:[
          {hour:1,label:"Theory",desc:"When to memo, useTransition, useDeferredValue, Suspense, lazy, react-window virtualization"},
          {hour:2,label:"Code Lab",desc:"Optimize a slow 10k-row data table: virtualization, memoized rows, deferred filter"},
          {hour:3,label:"Debug & Review",desc:"Profiler before/after, measure FPS, component render counts, document improvements"}
        ],
        practiceTask:"Optimize a data grid with 10,000 rows to run at 60fps scroll. Use: react-window virtualization, React.memo rows, useDeferredValue for filter, useTransition for sort. Prove with Profiler.",
        referenceNotes:`// REACT PERFORMANCE TOOLKIT

// React.memo with custom comparator
const Row = React.memo(({ data, onSelect }) => (
  <tr onClick={() => onSelect(data.id)}>
    <td>{data.name}</td>
    <td>{data.status}</td>
  </tr>
), (prev, next) =>
  prev.data === next.data && prev.onSelect === next.onSelect
);

// useTransition — non-urgent updates
const [isPending, startTransition] = useTransition();
function handleSearch(q) {
  setInput(q);                              // urgent: immediate
  startTransition(() => setFilter(q));      // non-urgent: deferrable
}

// useDeferredValue
const deferred = useDeferredValue(filter);
const filtered = useMemo(
  () => rows.filter(r => r.name.includes(deferred)),
  [rows, deferred]
);

// Code splitting
const Heavy = lazy(() => import('./HeavyComponent'));
<Suspense fallback={<Skeleton />}>
  <Heavy />
</Suspense>

// Virtualization
import { FixedSizeList as List } from 'react-window';
<List height={600} itemCount={10000} itemSize={50} width="100%">
  {({ index, style }) => <Row style={style} data={rows[index]} />}
</List>`
      },
      {
        id:"w3d4", day:18, title:"React Router v6 & Data Loading Patterns",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=Ul3y1LXxzdU",
        videoTitle:"React Router v6 — Web Dev Simplified",
        tasks:[
          {hour:1,label:"Theory",desc:"RouterProvider, loaders, actions, Outlet, useLoaderData, useNavigation, optimistic UI"},
          {hour:2,label:"Code Lab",desc:"Build CRUD app: loader for fetching, action for mutations, optimistic delete, URL-based filters"},
          {hour:3,label:"Debug & Review",desc:"Test all nav scenarios: back/forward, deep links, protected routes, 404 page"}
        ],
        practiceTask:"Build a contacts manager: list (with URL search params for filter), detail view, create/edit/delete using actions. Optimistic UI for all mutations. Protected routes with auth loader.",
        referenceNotes:`// REACT ROUTER v6 PATTERNS

const router = createBrowserRouter([{
  path: '/',
  element: <Layout />,       // contains <Outlet />
  errorElement: <ErrorPage />,
  children: [
    { index: true, element: <Home /> },
    {
      path: 'contacts',
      element: <ContactsLayout />,
      loader: contactsLoader,    // fetch before render
      children: [
        { index: true, element: <ContactList /> },
        {
          path: ':id',
          element: <ContactDetail />,
          loader: contactLoader,
          action: contactAction,  // handle form mutations
        }
      ]
    }
  ]
}]);

// Loader
export async function contactLoader({ params }) {
  const contact = await getContact(params.id);
  if (!contact) throw new Response('Not Found', { status: 404 });
  return { contact };
}

// Action (handles form POST)
export async function contactAction({ request, params }) {
  const data = Object.fromEntries(await request.formData());
  await updateContact(params.id, data);
  return redirect('/contacts/' + params.id);
}

// Optimistic UI
const fetcher = useFetcher();
const isDeleting = fetcher.state !== 'idle';`
      },
      {
        id:"w3d5", day:19, title:"Zustand & React Query: Client + Server State",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=5-1LM2NySR0",
        videoTitle:"Zustand & React Query — Theo t3.gg",
        tasks:[
          {hour:1,label:"Theory",desc:"Client vs server state, Zustand slices, React Query staleTime/gcTime, optimistic mutations"},
          {hour:2,label:"Code Lab",desc:"E-commerce app: Zustand for cart (client), React Query for products/orders (server)"},
          {hour:3,label:"Debug & Review",desc:"React Query DevTools + Zustand DevTools, identify over-fetching, test offline"}
        ],
        practiceTask:"Build e-commerce listing: Zustand cart (add/remove/qty/persist to localStorage), React Query products with infinite scroll, optimistic add-to-cart mutation, background refetch on window focus.",
        referenceNotes:`// ZUSTAND + REACT QUERY

// Zustand store with persist middleware
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(persist(
  (set, get) => ({
    items: [],
    addItem: (product) => set(state => ({
      items: state.items.find(i => i.id === product.id)
        ? state.items.map(i => i.id === product.id ? { ...i, qty: i.qty+1 } : i)
        : [...state.items, { ...product, qty: 1 }]
    })),
    removeItem: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
    total: () => get().items.reduce((s,i) => s + i.price * i.qty, 0),
    clear: () => set({ items: [] }),
  }),
  { name: 'cart' } // localStorage key
));

// React Query
const { data, isPending, error } = useQuery({
  queryKey: ['products', page, category],
  queryFn: () => fetchProducts({ page, category }),
  staleTime: 5 * 60 * 1000,
  placeholderData: keepPreviousData,
});

const mutation = useMutation({
  mutationFn: createOrder,
  onMutate: async (newOrder) => {
    await queryClient.cancelQueries({ queryKey: ['orders'] });
    const previous = queryClient.getQueryData(['orders']);
    queryClient.setQueryData(['orders'], old => [...old, { ...newOrder, id: 'temp' }]);
    return { previous };
  },
  onError: (err, vars, ctx) => queryClient.setQueryData(['orders'], ctx.previous),
  onSettled: () => queryClient.invalidateQueries({ queryKey: ['orders'] }),
});`
      },
      {
        id:"w3d6", day:20, title:"React Forms: React Hook Form & Zod Validation",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=u6PQ5xZAv7Q",
        videoTitle:"React Hook Form + Zod — Web Dev Simplified",
        tasks:[
          {hour:1,label:"Theory",desc:"Controlled vs uncontrolled, React Hook Form register/watch/setValue, Zod schema validation"},
          {hour:2,label:"Code Lab",desc:"Build complex form: multi-step, dynamic fields, file upload, server-side error handling"},
          {hour:3,label:"Debug & Review",desc:"Test all validation scenarios, keyboard navigation, screen reader announcement of errors"}
        ],
        practiceTask:"Build a complete user registration form: 3 steps, Zod schema per step, password strength meter, avatar upload with preview, async username check, animated step transitions.",
        referenceNotes:`// REACT HOOK FORM + ZOD

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email:    z.string().email('Invalid email'),
  password: z.string().min(8).regex(/[A-Z]/, 'Need uppercase').regex(/[0-9]/, 'Need number'),
  confirm:  z.string(),
  age:      z.number().min(18, 'Must be 18+'),
}).refine(data => data.password === data.confirm, {
  message: "Passwords don't match",
  path: ['confirm'],
});

type FormData = z.infer<typeof schema>;

function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    watch,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      await createUser(data);
    } catch(e: any) {
      // Server-side errors
      setError('email', { message: e.message });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} aria-invalid={!!errors.email} />
      {errors.email && <p role="alert">{errors.email.message}</p>}
      <button disabled={isSubmitting}>
        {isSubmitting ? 'Creating...' : 'Create Account'}
      </button>
    </form>
  );
}`
      },
      {
        id:"w3d7", day:21, title:"Week 3 Project: Full React Dashboard",
        techStack:"frontend", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=Yk-1gSBxfVM",
        videoTitle:"React Admin Dashboard — JavaScript Mastery",
        tasks:[
          {hour:1,label:"Setup & Architecture",desc:"Vite+React+TS+Tailwind+React Query+Zustand+React Router. Configure ESLint, Prettier, Husky"},
          {hour:2,label:"Build Dashboard",desc:"Sidebar nav, stat cards, Recharts line chart, sortable/filterable data table, user dropdown"},
          {hour:3,label:"Polish & Deploy",desc:"Error Boundaries, Suspense loading, Lighthouse 90+, deploy to Vercel with CI/CD"}
        ],
        practiceTask:"Build a complete analytics dashboard: sidebar, 4 stat cards, line/bar chart with Recharts, data table (sort/filter/paginate/export), dark mode, real data from public API. Deploy to Vercel.",
        referenceNotes:`// PRODUCTION REACT ARCHITECTURE

// src/
//   components/
//     ui/         — Button, Input, Modal, Toast (shadcn/ui)
//     layout/     — AppShell, Sidebar, Header, Breadcrumbs
//     features/   — domain-specific composite components
//   hooks/        — useAuth, useTheme, useBreakpoint
//   stores/       — Zustand stores
//   queries/      — React Query definitions (queryKey factories)
//   lib/          — axios instance, queryClient
//   utils/        — pure functions (format, parse, validate)
//   types/        — shared TypeScript types
//   routes/       — route components + loaders

// Error Boundary
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { logger.error(error, info); }
  render() {
    if (this.state.hasError) return (
      <div role="alert">
        <h2>Something went wrong</h2>
        <button onClick={() => this.setState({ hasError: false })}>Try again</button>
      </div>
    );
    return this.props.children;
  }
}`
      }
    ]
  },
  {
    week: 4, weekTitle: "Node.js: Event Loop, Express & REST APIs",
    days: [
      {
        id:"w4d1", day:22, title:"Node.js Architecture, Streams & Worker Threads",
        techStack:"node", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=ENrzD9HAZK4",
        videoTitle:"Node.js Event Loop — Hussein Nasser",
        tasks:[
          {hour:1,label:"Theory",desc:"V8 + libuv, event loop phases, microtask queue, Streams, Worker Threads, cluster mode"},
          {hour:2,label:"Code Lab",desc:"Build a CSV→JSON pipeline with Transform streams. Process 1GB file without buffering."},
          {hour:3,label:"Debug & Review",desc:"Profile with --inspect, identify blocking operations, use clinic.js flamegraph"}
        ],
        practiceTask:"Build a CSV-to-JSON converter handling 1GB files using Transform streams. Show progress %. Never use more than 50MB RAM. Benchmark vs fs.readFileSync approach.",
        referenceNotes:`// NODE.JS CHEATSHEET

// Event Loop phases (simplified):
// timers → I/O → poll → check (setImmediate) → close
// Microtasks (Promise.then, queueMicrotask) run between phases

// Streams
const { pipeline } = require('stream/promises');
const { Transform } = require('stream');

const csvToJson = new Transform({
  objectMode: true,
  transform(chunk, _, cb) {
    const [header, ...rows] = chunk.toString().trim().split('\n');
    const keys = header.split(',');
    rows.forEach(row => this.push(JSON.parse(JSON.stringify(
      Object.fromEntries(row.split(',').map((v,i) => [keys[i], v]))
    ))));
    cb();
  }
});

await pipeline(
  fs.createReadStream('large.csv', { highWaterMark: 64 * 1024 }),
  csvToJson,
  fs.createWriteStream('output.jsonl')
);

// Worker Threads
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
if (isMainThread) {
  const worker = new Worker(__filename, { workerData: { items: bigArray } });
  worker.on('message', result => console.log(result));
} else {
  const result = expensiveComputation(workerData.items);
  parentPort.postMessage(result);
}`
      },
      {
        id:"w4d2", day:23, title:"Express.js: Routing, Middleware & Error Handling",
        techStack:"node", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=L72fhGm1tfE",
        videoTitle:"Express.js Crash Course — Traversy Media",
        tasks:[
          {hour:1,label:"Theory",desc:"Middleware chain, asyncHandler wrapper, Router pattern, centralized error handler, helmet/cors/morgan"},
          {hour:2,label:"Code Lab",desc:"Build bookstore REST API with Zod validation, rate limiting, proper error responses"},
          {hour:3,label:"Debug & Review",desc:"Test all routes with HTTPie, verify error responses, check security headers with securityheaders.com"}
        ],
        practiceTask:"Build a RESTful bookstore API: CRUD for books/authors, Zod validation, rate limiting, Morgan logging, centralized error handling, proper HTTP status codes. Full Postman collection.",
        referenceNotes:`// EXPRESS.JS PATTERNS

const app = express();
app.use(express.json({ limit:'10mb' }));
app.use(cors({ origin: process.env.ALLOWED_ORIGINS?.split(',') }));
app.use(helmet());
app.use(morgan('combined'));

// asyncHandler — eliminates try-catch repetition
const asyncHandler = fn => (req,res,next) =>
  Promise.resolve(fn(req,res,next)).catch(next);

// Router module
const router = express.Router();

router.get('/', asyncHandler(async (req,res) => {
  const { page=1, limit=20, sort='name' } = req.query;
  const data = await Service.findAll({ page:+page, limit:+limit, sort });
  res.json({ data, meta:{ page:+page, limit:+limit } });
}));

router.post('/', validateBody(schema), asyncHandler(async (req,res) => {
  const item = await Service.create(req.body);
  res.status(201).json(item);
}));

// Centralized error handler (4 args = error handler)
app.use((err,req,res,next) => {
  const status = err.status ?? 500;
  logger.error({ err, url:req.url, method:req.method });
  res.status(status).json({
    error: status < 500 ? err.message : 'Internal Server Error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});`
      },
      {
        id:"w4d3", day:24, title:"JWT Authentication & Role-Based Authorization",
        techStack:"node", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=mbsmsi7l3r4",
        videoTitle:"JWT Auth from Scratch — Web Dev Simplified",
        tasks:[
          {hour:1,label:"Theory",desc:"JWT header.payload.signature, access vs refresh tokens, token rotation, httpOnly cookies, CSRF"},
          {hour:2,label:"Code Lab",desc:"Build: register, login, refresh token rotation, logout (invalidation), role-based access control"},
          {hour:3,label:"Debug & Review",desc:"Test with Postman, verify token expiry, add brute force protection (express-rate-limit on auth)"}
        ],
        practiceTask:"Build a production auth system: email registration+verification, login with access/refresh tokens, token rotation, logout invalidating all tokens, password reset via time-limited email token.",
        referenceNotes:`// JWT AUTH SYSTEM

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const AuthService = {
  async register(email, password) {
    const hash = await bcrypt.hash(password, 12);
    const user = await UserRepo.create({ email, password: hash });
    return this.issueTokens(user);
  },
  async login(email, password) {
    const user = await UserRepo.findByEmail(email);
    if (!user || !await bcrypt.compare(password, user.password))
      throw Object.assign(new Error('Invalid credentials'), { status:401 });
    return this.issueTokens(user);
  },
  issueTokens(user) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      accessToken:  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn:'15m' }),
      refreshToken: jwt.sign({ sub:user.id }, process.env.REFRESH_SECRET, { expiresIn:'7d' }),
    };
  },
};

// Middleware
const authenticate = async (req,res,next) => {
  const token = req.headers.authorization?.replace('Bearer ','');
  if (!token) return next(Object.assign(new Error('No token'), { status:401 }));
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch(e) { next(Object.assign(e, { status:401 })); }
};

const authorize = (...roles) => (req,res,next) =>
  roles.includes(req.user.role) ? next() : next(Object.assign(new Error('Forbidden'), { status:403 }));`
      },
      {
        id:"w4d4", day:25, title:"REST API Design, OpenAPI & Versioning",
        techStack:"node", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=6sUbt-Qp6Pg",
        videoTitle:"REST API Best Practices — Fireship",
        tasks:[
          {hour:1,label:"Theory",desc:"REST constraints, HATEOAS, URL design, HTTP status codes, idempotency, ETag, API versioning"},
          {hour:2,label:"Code Lab",desc:"Document bookstore API with Swagger/OpenAPI 3.0. Generate TypeScript client. Add contract tests."},
          {hour:3,label:"Debug & Review",desc:"Validate spec, test generated client, verify all status codes, check pagination links"}
        ],
        practiceTask:"Write complete OpenAPI 3.0 spec for a social media API (users, posts, comments, likes, follows). Generate TS client with openapi-typescript. Write contract tests that fail when spec changes.",
        referenceNotes:`// REST API DESIGN RULES

// URL naming
GET    /api/v1/posts           — list (paginated)
POST   /api/v1/posts           — create
GET    /api/v1/posts/:id       — get one
PUT    /api/v1/posts/:id       — replace (full update)
PATCH  /api/v1/posts/:id       — partial update
DELETE /api/v1/posts/:id       — delete
GET    /api/v1/users/:id/posts — nested resource

// Consistent response envelope
{
  "data": [...],
  "meta": { "page":1, "limit":20, "total":150, "totalPages":8 },
  "links": {
    "self":  "/api/v1/posts?page=1",
    "next":  "/api/v1/posts?page=2",
    "prev":  null
  }
}

// Status codes
// 200 OK         — GET, PATCH success
// 201 Created    — POST success
// 204 No Content — DELETE success
// 400 Bad Request    — invalid input
// 401 Unauthorized   — not authenticated
// 403 Forbidden      — not authorized
// 404 Not Found      — resource missing
// 409 Conflict       — duplicate resource
// 422 Unprocessable  — validation failed
// 429 Too Many Req   — rate limited
// 500 Internal Error — server bug`
      },
      {
        id:"w4d5", day:26, title:"Node.js + PostgreSQL: Raw SQL & Query Patterns",
        techStack:"node", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=ufdHsFClAk0",
        videoTitle:"Node.js + PostgreSQL — TechWorld with Nana",
        tasks:[
          {hour:1,label:"Theory",desc:"Connection pooling, parameterized queries (SQL injection prevention), transactions, ACID"},
          {hour:2,label:"Code Lab",desc:"Build repository pattern on pg Pool: CRUD + transactions for a banking transfer system"},
          {hour:3,label:"Debug & Review",desc:"Test connection pool exhaustion, transaction rollback, EXPLAIN ANALYZE on queries"}
        ],
        practiceTask:"Build a bank transfer API using raw pg. Implement: create account, deposit, withdraw, transfer (atomic transaction), history. Prevent overdraft with DB CHECK constraint. Handle concurrent transfers.",
        referenceNotes:`// pg POOL + TRANSACTION PATTERN

const { Pool } = require('pg');
const pool = new Pool({
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Always use $1 placeholders — NEVER string interpolation
async function findUser(email) {
  const { rows } = await pool.query(
    'SELECT id, name, email FROM users WHERE email = $1 AND deleted_at IS NULL',
    [email]
  );
  return rows[0] ?? null;
}

// Transactions — always release client
async function transfer(fromId, toId, amount) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows: [from] } = await client.query(
      'SELECT balance FROM accounts WHERE id = $1 FOR UPDATE', [fromId]
    );
    if (from.balance < amount) throw new Error('Insufficient funds');
    await client.query('UPDATE accounts SET balance = balance - $1 WHERE id = $2', [amount, fromId]);
    await client.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2', [amount, toId]);
    await client.query('COMMIT');
  } catch(e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release(); // ALWAYS release
  }
}`
      },
      {
        id:"w4d6", day:27, title:"Testing Node.js: Jest + Supertest + MSW",
        techStack:"node", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=r5L1XRZaCR0",
        videoTitle:"API Testing with Jest — Web Dev Simplified",
        tasks:[
          {hour:1,label:"Theory",desc:"Test pyramid, Jest mocks/spies/fakes, Supertest for HTTP, test database strategies, coverage"},
          {hour:2,label:"Code Lab",desc:"Write unit tests for all services, integration tests for all API endpoints with test DB"},
          {hour:3,label:"Debug & Review",desc:"Coverage report, untested paths, set 80% CI threshold, GitHub Actions workflow"}
        ],
        practiceTask:"Write full test suite for bookstore API: unit tests with mocks for services, integration tests for all endpoints, edge cases (not found, duplicate, invalid input). Must hit 80%+ coverage.",
        referenceNotes:`// JEST + SUPERTEST CHEATSHEET

// Unit test (mock dependencies)
describe('AuthService.login', () => {
  it('returns tokens for valid credentials', async () => {
    jest.spyOn(UserRepo, 'findByEmail').mockResolvedValue(testUser);
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);
    
    const result = await AuthService.login('test@test.com', 'pass');
    
    expect(result.accessToken).toMatch(/^[\w-]+\.[\w-]+\.[\w-]+$/);
    expect(UserRepo.findByEmail).toHaveBeenCalledWith('test@test.com');
  });
  
  it('throws 401 for wrong password', async () => {
    jest.spyOn(UserRepo, 'findByEmail').mockResolvedValue(testUser);
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(false);
    await expect(AuthService.login('x@x.com', 'wrong')).rejects.toMatchObject({ status: 401 });
  });
});

// Integration test (real HTTP)
describe('POST /api/v1/auth/login', () => {
  beforeEach(() => db.seed());
  afterAll(() => db.destroy());
  
  it('returns 200 with tokens', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email:'test@test.com', password:'Password1!' });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ accessToken: expect.any(String) });
  });
  
  it('rate limits after 5 attempts', async () => {
    for (let i = 0; i < 5; i++) await request(app).post('/api/v1/auth/login').send({ email:'x@x.com', password:'wrong' });
    const res = await request(app).post('/api/v1/auth/login').send({ email:'x@x.com', password:'wrong' });
    expect(res.status).toBe(429);
  });
});`
      },
      {
        id:"w4d7", day:28, title:"Week 4 Project: Production REST API",
        techStack:"node", completed:false,
        videoUrl:"https://www.youtube.com/watch?v=qwfE7fSVaZM",
        videoTitle:"Node.js Production API — Traversy Media",
        tasks:[
          {hour:1,label:"Architecture",desc:"Modular folder structure, env validation (Zod), pino logging, graceful shutdown, health check"},
          {hour:2,label:"Build Blog API",desc:"Users, posts, comments, tags, likes. Full CRUD, auth, pagination, search, file upload."},
          {hour:3,label:"Docker & Deploy",desc:"Multi-stage Dockerfile, Docker Compose, deploy to Railway/Render, GitHub Actions CI"}
        ],
        practiceTask:"Build a production-ready Blog API with: auth, CRUD posts/comments, tags, likes, bookmarks, user profiles, search. Containerize with Docker. Deploy with CI/CD pipeline. Full OpenAPI docs.",
        referenceNotes:`// PRODUCTION NODE.JS STRUCTURE
// src/
//   config/      — env validation (Zod), constants
//   middleware/  — auth, rateLimit, validate, requestId
//   modules/
//     users/     — router, service, repo, schema, test
//     posts/     — router, service, repo, schema, test
//   lib/         — db pool, redis, logger, mailer
//   app.js       — Express setup
//   server.js    — HTTP server + graceful shutdown

// Graceful shutdown
const server = app.listen(PORT);
const shutdown = async (signal) => {
  console.log(signal + ' received, shutting down...');
  server.close(async () => {
    await pool.end();
    await redis.quit();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000); // force after 10s
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT',  () => shutdown('SIGINT'));

// Health check
app.get('/health', async (_,res) => {
  const dbOk = await pool.query('SELECT 1').then(()=>true).catch(()=>false);
  res.status(dbOk ? 200 : 503).json({
    status: dbOk ? 'healthy' : 'degraded',
    uptime: process.uptime(),
    services: { db: dbOk ? 'ok' : 'error' }
  });
});`
      }
    ]
  },
  {
    week: 5, weekTitle: "Node.js Advanced: Security, Redis & Microservices",
    days: [
      { id:"w5d1", day:29, title:"Node.js Security: Helmet, Rate Limiting & Input Validation",techStack:"node",completed:false, videoUrl:"https://www.youtube.com/watch?v=iMLdpSTwPl4",videoTitle:"Node.js Security — OWASP Guide", tasks:[{hour:1,label:"Theory",desc:"OWASP Top 10, SQL injection, XSS, CSRF, security headers, secrets management, npm audit"},{hour:2,label:"Code Lab",desc:"Audit blog API for OWASP Top 10, fix each vulnerability, add CSP headers, input sanitization"},{hour:3,label:"Debug & Review",desc:"Run OWASP ZAP scanner, npm audit fix, check security headers with securityheaders.com"}], practiceTask:"Security audit your blog API: run OWASP ZAP scan, fix all HIGH/MEDIUM findings, add audit logging for sensitive operations, implement CSRF for session-based auth.", referenceNotes:`// SECURITY HARDENING\napp.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc:["'self'"], scriptSrc:["'self'"] } } }));\napp.use(rateLimit({ windowMs:15*60*1000, max:100 }));\napp.use(rateLimit({ windowMs:60*60*1000, max:5, skip:(req)=>!req.path.includes('auth') }));\n// Zod validation\nconst schema = z.object({ email: z.string().email().toLowerCase().trim(), password: z.string().min(8).max(100) });\nfunction validateBody(schema) {\n  return (req,res,next) => {\n    const r = schema.safeParse(req.body);\n    if (!r.success) return res.status(422).json({ errors: r.error.flatten() });\n    req.body = r.data; next();\n  };\n}` },
      { id:"w5d2", day:30, title:"Redis: Caching, Sessions & Pub/Sub",techStack:"node",completed:false, videoUrl:"https://www.youtube.com/watch?v=jgpVdJB2sKQ",videoTitle:"Redis Crash Course — TechWorld with Nana", tasks:[{hour:1,label:"Theory",desc:"Redis data structures, cache strategies (cache-aside/write-through/write-behind), TTL, pub/sub"},{hour:2,label:"Code Lab",desc:"Add Redis caching to blog API: cache posts list, single post, user profile, auto-invalidate on write"},{hour:3,label:"Debug & Review",desc:"Monitor cache hit rate, test invalidation, simulate cache stampede and fix with locks"}], practiceTask:"Add Redis to blog API: cache all GET endpoints with tags, invalidate on mutations, distributed rate limiting, pub/sub for email notifications on new posts. Achieve 95% cache hit rate.", referenceNotes:`// REDIS PATTERNS\nconst redis = await createClient({ url: process.env.REDIS_URL }).connect();\n// Cache-aside\nasync function getUser(id) {\n  const cached = await redis.get('user:'+id);\n  if (cached) return JSON.parse(cached);\n  const user = await UserRepo.findById(id);\n  if (user) await redis.setEx('user:'+id, 3600, JSON.stringify(user));\n  return user;\n}\n// Lock (prevent stampede)\nconst lock = await redis.set('lock:report', '1', { NX:true, EX:30 });\nif (!lock) return res.status(409).json({ error:'Already processing' });\ntry { await generateReport(); } finally { await redis.del('lock:report'); }` },
      { id:"w5d3", day:31, title:"WebSockets & Real-Time with Socket.io",techStack:"node",completed:false, videoUrl:"https://www.youtube.com/watch?v=ZKEqqIO7n-k",videoTitle:"Socket.io Complete Course — Traversy Media", tasks:[{hour:1,label:"Theory",desc:"WebSocket protocol, Socket.io rooms/namespaces/acknowledgements, reconnection, broadcasting"},{hour:2,label:"Code Lab",desc:"Build real-time chat: multiple rooms, typing indicators, online presence, message history"},{hour:3,label:"Debug & Review",desc:"Test with multiple browser tabs, simulate disconnection, verify message ordering"}], practiceTask:"Build a Slack-like real-time chat: channels, DMs, typing indicators, read receipts, online presence, file sharing, emoji reactions, message threading. Load test with 500 concurrent users.", referenceNotes:`// SOCKET.IO PATTERNS\nconst io = new Server(server, { cors:{ origin: process.env.FRONTEND_URL } });\nio.use(async (socket,next) => {\n  try { socket.user = jwt.verify(socket.handshake.auth.token, process.env.JWT_SECRET); next(); }\n  catch { next(new Error('Unauthorized')); }\n});\nio.on('connection', socket => {\n  socket.on('join:room', async roomId => {\n    await socket.join(roomId);\n    const history = await MessageRepo.findByRoom(roomId);\n    socket.emit('chat:history', history);\n    socket.to(roomId).emit('user:joined', socket.user);\n  });\n  socket.on('message:send', async ({ roomId, content }) => {\n    const msg = await MessageRepo.create({ roomId, userId:socket.user.sub, content });\n    io.to(roomId).emit('message:new', msg);\n  });\n});` },
      { id:"w5d4", day:32, title:"File Uploads: Multer + AWS S3",techStack:"node",completed:false, videoUrl:"https://www.youtube.com/watch?v=eyvnlmvyaVo",videoTitle:"AWS S3 with Node.js — Traversy Media", tasks:[{hour:1,label:"Theory",desc:"Multer config, S3 presigned URLs, sharp image optimization, CDN configuration"},{hour:2,label:"Code Lab",desc:"Build avatar upload: Multer → Sharp resize/WebP → S3. Add presigned URL for direct uploads."},{hour:3,label:"Debug & Review",desc:"Test file size limits, invalid types, S3 errors, CDN cache headers, virus scanning"}], practiceTask:"Build a file sharing platform: upload PDF/images/videos up to 100MB, generate shareable links with expiry, track download count, files in S3, metadata in PostgreSQL, thumbnail generation.", referenceNotes:`// FILE UPLOAD PATTERN\nconst upload = multer({ storage:multer.memoryStorage(), limits:{ fileSize:5*1024*1024 }, fileFilter:(_,f,cb) => cb(null,['image/jpeg','image/png','image/webp'].includes(f.mimetype)) });\napp.post('/upload/avatar', auth, upload.single('file'), async (req,res,next) => {\n  try {\n    const buffer = await sharp(req.file.buffer).resize(200,200,{fit:'cover'}).webp({quality:80}).toBuffer();\n    const key = 'avatars/'+req.user.sub+'-'+Date.now()+'.webp';\n    await s3.send(new PutObjectCommand({ Bucket:process.env.S3_BUCKET, Key:key, Body:buffer, ContentType:'image/webp' }));\n    res.json({ url: 'https://'+process.env.S3_BUCKET+'.s3.amazonaws.com/'+key });\n  } catch(e) { next(e); }\n});` },
      { id:"w5d5", day:33, title:"Node.js Clean Architecture & SOLID Principles",techStack:"node",completed:false, videoUrl:"https://www.youtube.com/watch?v=RQG_41QnuAk",videoTitle:"Clean Architecture in Node.js — Khalil Stemmler", tasks:[{hour:1,label:"Theory",desc:"Hexagonal architecture, ports/adapters, dependency inversion, use cases, domain layer isolation"},{hour:2,label:"Code Lab",desc:"Refactor blog API to Clean Architecture. Domain layer must have ZERO framework dependencies."},{hour:3,label:"Debug & Review",desc:"Unit test domain layer without DB or HTTP. Verify no Express/pg imports in domain."}], practiceTask:"Refactor your blog API to Clean Architecture. Domain layer zero external deps. Swap PostgreSQL for SQLite in tests. All use cases unit-testable with mock repos. No framework bleeds into domain.", referenceNotes:`// CLEAN ARCHITECTURE\n// Domain (zero deps) → Application (use cases) → Infrastructure (frameworks)\nclass CreatePost {\n  constructor(postRepo, notificationService, eventBus) {\n    this.postRepo = postRepo;\n    this.notificationService = notificationService;\n    this.eventBus = eventBus;\n  }\n  async execute({ title, content, authorId }) {\n    const post = new Post({ id:uuid(), title, content, authorId });\n    post.validate(); // domain validation\n    await this.postRepo.save(post);\n    await this.eventBus.publish(new PostCreated(post));\n    return post;\n  }\n}\n// Infrastructure adapter\nclass PostgresPostRepo extends PostRepository {\n  async save(post) {\n    await pool.query('INSERT INTO posts...', [post.id, post.title]);\n  }\n}` },
      { id:"w5d6", day:34, title:"CI/CD, Docker & Production Deployment",techStack:"node",completed:false, videoUrl:"https://www.youtube.com/watch?v=R8_veQiYBjI",videoTitle:"GitHub Actions CI/CD — TechWorld with Nana", tasks:[{hour:1,label:"Theory",desc:"CI/CD principles, GitHub Actions workflow, multi-stage Docker builds, secrets management, blue-green deploys"},{hour:2,label:"Code Lab",desc:"Write full pipeline: lint → test → coverage check → Docker build → push → deploy"},{hour:3,label:"Debug & Review",desc:"Test pipeline with failing test, verify rollback, add Slack notification on deploy"}], practiceTask:"Set up complete CI/CD for blog API: lint, TypeCheck, test (80%+ required), Docker multi-stage build, push to GHCR, deploy to Railway. Add Slack notification on success/failure.", referenceNotes:`# .github/workflows/ci.yml\nname: CI/CD\non:\n  push: { branches: [main] }\n  pull_request: { branches: [main] }\njobs:\n  test:\n    runs-on: ubuntu-latest\n    services:\n      postgres: { image: postgres:16, env: { POSTGRES_PASSWORD: test } }\n      redis: { image: redis:7 }\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: '20', cache: 'npm' }\n      - run: npm ci\n      - run: npm run lint && npm run type-check\n      - run: npm test -- --coverage\n  deploy:\n    needs: test\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest\n    steps:\n      - uses: docker/build-push-action@v5\n        with: { push: true, tags: ghcr.io/\${{ github.repository }}:latest }` },
      { id:"w5d7", day:35, title:"Week 5 Project: Microservices Platform",techStack:"node",completed:false, videoUrl:"https://www.youtube.com/watch?v=lL_j7ilk7rc",videoTitle:"Microservices with Node.js — TechWorld with Nana", tasks:[{hour:1,label:"Architecture",desc:"Design microservices: API Gateway, User Service, Post Service, Notification Service, Message Queue"},{hour:2,label:"Build",desc:"Implement all services, API Gateway with http-proxy-middleware, RabbitMQ/BullMQ for events"},{hour:3,label:"Test & Deploy",desc:"Test inter-service communication, circuit breaker, deploy full stack with Docker Compose"}], practiceTask:"Build e-commerce microservices: API Gateway, User Service, Product Service, Order Service, Payment Service. BullMQ for async events. Circuit breaker. Saga pattern for order flow. Full observability.", referenceNotes:`// MICROSERVICES GATEWAY\nconst { createProxyMiddleware } = require('http-proxy-middleware');\napp.use('/api/users',  createProxyMiddleware({ target:'http://user-service:3001' }));\napp.use('/api/posts',  createProxyMiddleware({ target:'http://post-service:3002' }));\napp.use('/api/orders', createProxyMiddleware({ target:'http://order-service:3003' }));\n// Circuit Breaker\nconst CircuitBreaker = require('opossum');\nconst breaker = new CircuitBreaker(fetchUserService, { timeout:3000, errorThresholdPercentage:50, resetTimeout:30000 });\nbreaker.fallback(() => ({ id:null, name:'Unknown User' }));\n// Saga pattern\nclass OrderSaga {\n  async execute(order) {\n    await PaymentService.charge(order);\n    await InventoryService.reserve(order);\n    await NotificationService.confirm(order);\n    await OrderService.confirm(order.id);\n  }\n  async compensate(order) { await PaymentService.refund(order); await OrderService.cancel(order.id); }\n}` }
    ]
  },
  {
    week: 6, weekTitle: "Node.js: GraphQL, Message Queues & Production",
    days: [
      { id:"w6d1",day:36,title:"GraphQL API with Apollo Server",techStack:"node",completed:false,videoUrl:"https://www.youtube.com/watch?v=ed8SzALqVTI",videoTitle:"GraphQL Full Course — freeCodeCamp",tasks:[{hour:1,label:"Theory",desc:"Schema-first design, resolvers, N+1 problem, DataLoader, subscriptions, persisted queries"},{hour:2,label:"Code Lab",desc:"Build GraphQL API for blog: queries, mutations, subscriptions, DataLoader for N+1 prevention"},{hour:3,label:"Debug & Review",desc:"Apollo Studio query analysis, add depth limiting, test subscriptions with multiple clients"}],practiceTask:"Build a Twitter-like GraphQL API: tweets, retweets, likes, follows, timeline feed. Cursor pagination, real-time subscriptions, DataLoader for all relations. Zero N+1 queries.",referenceNotes:`// GRAPHQL + APOLLO\nconst typeDefs = \`#graphql\n  type Post { id:ID! title:String! author:User! comments:[Comment!]! likeCount:Int! }\n  type Query { post(id:ID!): Post; posts(first:Int, after:String): PostConnection! }\n  type Mutation { createPost(input:CreatePostInput!): Post! }\n  type Subscription { postCreated:Post! }\n\`;\n// DataLoader (batch to prevent N+1)\nconst userLoader = new DataLoader(async ids => {\n  const users = await UserRepo.findByIds(ids);\n  return ids.map(id => users.find(u => u.id === id) ?? null);\n});\nconst resolvers = {\n  Post: {\n    author: (post,_,ctx) => ctx.loaders.user.load(post.authorId),\n  },\n};` },
      { id:"w6d2",day:37,title:"BullMQ: Job Queues & Background Processing",techStack:"node",completed:false,videoUrl:"https://www.youtube.com/watch?v=Cie5v59mrTg",videoTitle:"BullMQ Deep Dive — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"Queue vs pub/sub, BullMQ architecture, retry strategies, rate limiting, job prioritization, cron"},{hour:2,label:"Code Lab",desc:"Add BullMQ to blog API: email queue, image resize queue, Bull Board dashboard"},{hour:3,label:"Debug & Review",desc:"Test retry behavior, simulate worker crashes, monitor with Bull Board"}],practiceTask:"Build an order processing system: order created → payment processing → fulfillment → email. Each as a separate queue with workers. Handle failures gracefully. Bull Board monitoring dashboard.",referenceNotes:`// BULLMQ PATTERNS\nconst { Queue, Worker } = require('bullmq');\nconst emailQueue = new Queue('email', { connection });\n// Add job with retry\nawait emailQueue.add('welcome', { to:user.email }, { attempts:3, backoff:{ type:'exponential', delay:5000 } });\n// Worker\nconst worker = new Worker('email', async job => {\n  await job.updateProgress(10);\n  await sendEmail(job.data);\n  await job.updateProgress(100);\n}, { connection, concurrency:5 });\nworker.on('failed', (job,err) => logger.error({ jobId:job?.id, err }));\n// Cron job\nawait reportQueue.add('daily', {}, { repeat:{ pattern:'0 8 * * *' } });` },
      { id:"w6d3",day:38,title:"Node.js Performance: Profiling & APM",techStack:"node",completed:false,videoUrl:"https://www.youtube.com/watch?v=vIGZxeQUUFU",videoTitle:"Node.js Performance — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"CPU profiling, heap snapshots, clinic.js, OpenTelemetry tracing, Prometheus metrics"},{hour:2,label:"Code Lab",desc:"Set up pino logging, OpenTelemetry traces, Prometheus /metrics endpoint, Grafana dashboard"},{hour:3,label:"Debug & Review",desc:"k6 load test, identify bottlenecks from flamegraph, fix top 3 slowest endpoints"}],practiceTask:"Set up full observability for blog API: pino structured logs, OpenTelemetry traces to Jaeger, Prometheus metrics to Grafana. Run k6 load test at 500 RPS. Find and fix the bottleneck.",referenceNotes:`// NODE.JS OBSERVABILITY\nconst pino = require('pino');\nconst logger = pino({ level:'info', transport: process.env.NODE_ENV !== 'production' ? { target:'pino-pretty' } : undefined });\n// OpenTelemetry\nconst { trace } = require('@opentelemetry/api');\nconst tracer = trace.getTracer('blog-api');\nasync function findPost(id) {\n  return tracer.startActiveSpan('db.findPost', async span => {\n    span.setAttribute('post.id', id);\n    try { return await PostRepo.findById(id); }\n    catch(e) { span.recordException(e); throw e; }\n    finally { span.end(); }\n  });\n}\n// Prometheus\nconst httpRequestDuration = new Histogram({ name:'http_request_duration_seconds', help:'Duration', labelNames:['method','route','status'] });\napp.use((req,res,next) => { const end = httpRequestDuration.startTimer(); res.on('finish', ()=>end({ method:req.method, route:req.route?.path, status:res.statusCode })); next(); });` },
      { id:"w6d4",day:39,title:"Nginx & Load Balancing",techStack:"node",completed:false,videoUrl:"https://www.youtube.com/watch?v=7VAI73roXaY",videoTitle:"Nginx as API Gateway — TechWorld with Nana",tasks:[{hour:1,label:"Theory",desc:"Nginx as reverse proxy, load balancing algorithms, SSL termination, rate limiting, WebSocket proxying"},{hour:2,label:"Code Lab",desc:"Configure Nginx: load balance 3 Node instances, SSL with Let's Encrypt, caching, WebSocket"},{hour:3,label:"Debug & Review",desc:"Test with ab/hey, verify SSL grade with ssllabs.com, check cache headers"}],practiceTask:"Set up production Nginx: SSL termination with Let's Encrypt auto-renewal, load balance 3 Node.js instances, rate limiting, gzip, WebSocket proxying. SSL score A+ on ssllabs.com.",referenceNotes:`# NGINX CONFIG\nupstream app { least_conn; server app1:3000; server app2:3000; server app3:3000; keepalive 32; }\nserver {\n  listen 443 ssl http2;\n  ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;\n  ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;\n  ssl_protocols TLSv1.2 TLSv1.3;\n  gzip on; gzip_types application/json;\n  location /api/ {\n    proxy_pass http://app;\n    proxy_http_version 1.1;\n    proxy_set_header Upgrade \$http_upgrade;\n    proxy_set_header Connection 'upgrade';\n    proxy_set_header X-Real-IP \$remote_addr;\n    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;\n  }\n}` },
      { id:"w6d5",day:40,title:"Node.js Logging, Error Tracking & Alerting",techStack:"node",completed:false,videoUrl:"https://www.youtube.com/watch?v=q3p5TkMJ_pY",videoTitle:"Node.js Logging Best Practices",tasks:[{hour:1,label:"Theory",desc:"Structured logging, log levels, log aggregation (Loki/ELK), Sentry error tracking, alerting"},{hour:2,label:"Code Lab",desc:"Set up Sentry, PagerDuty alerting, structured logs shipped to Grafana Loki"},{hour:3,label:"Debug & Review",desc:"Simulate errors, verify Sentry captures, test alert thresholds"}],practiceTask:"Set up complete logging stack: Sentry for errors (with source maps), Grafana Loki for logs, custom alert when error rate > 1% or p99 latency > 500ms. Test by intentionally triggering errors.",referenceNotes:`// STRUCTURED LOGGING\nconst logger = pino({ serializers: { req: pino.stdSerializers.req, res: pino.stdSerializers.res } });\napp.use((req,res,next) => {\n  req.log = logger.child({ requestId: crypto.randomUUID() });\n  req.log.info({ req }, 'incoming request');\n  res.on('finish', () => req.log.info({ res, ms: Date.now()-start }, 'request complete'));\n  next();\n});\n// Sentry\nimport * as Sentry from '@sentry/node';\nSentry.init({ dsn: process.env.SENTRY_DSN, tracesSampleRate: 0.1 });\napp.use(Sentry.Handlers.requestHandler());\napp.use(Sentry.Handlers.errorHandler());` },
      { id:"w6d6",day:41,title:"Advanced PostgreSQL Integration & Prisma ORM",techStack:"node",completed:false,videoUrl:"https://www.youtube.com/watch?v=RebA5J-rlwg",videoTitle:"Prisma Full Course — freeCodeCamp",tasks:[{hour:1,label:"Theory",desc:"Prisma schema, relations, migrations, select vs include (N+1), $queryRaw, transactions"},{hour:2,label:"Code Lab",desc:"Migrate blog API from raw pg to Prisma. Keep all tests passing. Optimize with select."},{hour:3,label:"Debug & Review",desc:"Prisma Studio, log: ['query'], identify over-fetching, fix with select"}],practiceTask:"Migrate blog API to Prisma ORM: type-safe queries, proper relations, migrations, seeding with realistic data. Must handle: pagination, filtering, full-text search, nested create/update. Zero N+1.",referenceNotes:`// PRISMA PATTERNS\n// schema.prisma\nmodel Post {\n  id        String   @id @default(uuid())\n  title     String\n  content   String\n  author    User     @relation(fields:[authorId], references:[id])\n  authorId  String\n  tags      Tag[]    @relation("PostTags")\n  comments  Comment[]\n  createdAt DateTime @default(now())\n  @@index([authorId, createdAt(sort:Desc)])\n}\n// Efficient query (select prevents over-fetching)\nconst posts = await prisma.post.findMany({\n  where: { status:'PUBLISHED' },\n  select: { id:true, title:true, author: { select:{ id:true, name:true } }, _count: { select:{ comments:true } } },\n  orderBy: { createdAt:'desc' },\n  take: 20,\n  skip: (page-1)*20,\n});` },
      { id:"w6d7",day:42,title:"Week 6 Project: Production API Platform",techStack:"node",completed:false,videoUrl:"https://www.youtube.com/watch?v=4BibQ69MD8c",videoTitle:"Node.js Production Architecture",tasks:[{hour:1,label:"Production Setup",desc:"VPS provisioning, Nginx SSL, Docker Compose, secrets management, automated backups"},{hour:2,label:"Observability",desc:"Sentry, Grafana dashboard, Loki logs, uptime monitoring, automated load testing"},{hour:3,label:"Security & Performance",desc:"OWASP ZAP scan, fix all findings, k6 load test targeting 500 RPS < 50ms p95"}],practiceTask:"Deploy blog API to production: VPS + Nginx SSL + Docker Compose + Redis. Full observability (logs/traces/metrics). k6 load test at 500 RPS. Security scan with OWASP ZAP. Runbook documenting everything.",referenceNotes:`# PRODUCTION CHECKLIST\n# Infrastructure\n# ✅ Nginx reverse proxy + SSL (Let's Encrypt)\n# ✅ Multiple Node.js instances (cluster)\n# ✅ PostgreSQL with PgBouncer pooling\n# ✅ Redis for cache + sessions\n# ✅ BullMQ for async jobs\n# Security\n# ✅ Secrets in environment / Vault\n# ✅ Rate limiting (nginx + app level)\n# ✅ SQL injection prevention (parameterized)\n# ✅ XSS prevention (helmet CSP)\n# ✅ Dependency audit (npm audit weekly)\n# Observability\n# ✅ Structured logging (pino → Loki)\n# ✅ Distributed tracing (OpenTelemetry)\n# ✅ Metrics (Prometheus → Grafana)\n# ✅ Error tracking (Sentry)\n# ✅ Uptime monitoring (UptimeRobot)` }
    ]
  },
  {
    week: 7, weekTitle: "SQL & PostgreSQL: Foundations to Advanced",
    days: [
      { id:"w7d1",day:43,title:"SQL Data Modeling & Normalization",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=qw--VYLpxG4",videoTitle:"PostgreSQL Full Course — freeCodeCamp",tasks:[{hour:1,label:"Theory",desc:"Relational model, normalization (1NF-3NF-BCNF), data types, constraints, UUIDs, JSONB"},{hour:2,label:"Code Lab",desc:"Design blog database with proper normalization, all constraints, triggers for updated_at"},{hour:3,label:"Debug & Review",desc:"Test all constraints, cascade deletes, check nullability, verify triggers fire"}],practiceTask:"Design and implement a complete e-commerce DB: products, categories, inventory, orders, order_items, payments, reviews, shipping. Must be in 3NF. All constraints. Soft deletes. Audit log.",referenceNotes:`-- SQL DATA MODELING\nCREATE TABLE users (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  email VARCHAR(255) NOT NULL UNIQUE,\n  name  VARCHAR(100) NOT NULL,\n  role  VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('admin','user','mod')),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),\n  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),\n  deleted_at TIMESTAMPTZ\n);\n-- Auto-update trigger\nCREATE OR REPLACE FUNCTION set_updated_at()\nRETURNS TRIGGER AS \$\$ BEGIN NEW.updated_at = NOW(); RETURN NEW; END; \$\$ LANGUAGE plpgsql;\nCREATE TRIGGER users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION set_updated_at();\n-- Many-to-many\nCREATE TABLE post_tags (\n  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,\n  tag_id  INT  NOT NULL REFERENCES tags(id)  ON DELETE CASCADE,\n  PRIMARY KEY (post_id, tag_id)\n);` },
      { id:"w7d2",day:44,title:"SELECT Mastery: JOINs, Aggregates & Window Functions",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=9yeOJ0ZMUYw",videoTitle:"Advanced SQL — Striver",tasks:[{hour:1,label:"Theory",desc:"JOIN types (mental model), GROUP BY+HAVING, window functions (RANK/LAG/LEAD/SUM OVER), CTEs"},{hour:2,label:"Code Lab",desc:"Write 20 SQL queries of increasing complexity. Include all window functions. Cohort analysis."},{hour:3,label:"Debug & Review",desc:"EXPLAIN ANALYZE each, identify sequential scans, add indexes, re-benchmark"}],practiceTask:"SQL challenges: (1) Top 5 authors by views per month with window functions, (2) User cohort retention matrix, (3) Posts with no comments but >1000 views, (4) Rewrite N+1 to single JOIN query.",referenceNotes:`-- WINDOW FUNCTIONS\nSELECT p.title, p.views, u.name AS author,\n  RANK()         OVER (PARTITION BY p.user_id ORDER BY p.views DESC) AS rank_by_author,\n  ROW_NUMBER()   OVER (ORDER BY p.published_at DESC)                 AS global_rank,\n  LAG(p.views)   OVER (PARTITION BY p.user_id ORDER BY p.published_at) AS prev_views,\n  SUM(p.views)   OVER (PARTITION BY p.user_id) AS author_total,\n  AVG(p.views)   OVER (ORDER BY p.published_at ROWS 6 PRECEDING)    AS rolling_7d_avg,\n  views * 100.0 / SUM(views) OVER () AS pct_of_total\nFROM posts p JOIN users u ON p.user_id = u.id WHERE p.status = 'published';\n-- CTE\nWITH author_stats AS (\n  SELECT user_id, COUNT(*) AS posts, SUM(views) AS total_views FROM posts GROUP BY user_id\n)\nSELECT u.name, a.posts, a.total_views, RANK() OVER (ORDER BY a.total_views DESC) AS rank\nFROM author_stats a JOIN users u ON u.id = a.user_id;` },
      { id:"w7d3",day:45,title:"Indexes: B-Tree, Partial, Covering & GIN",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=-qNSXK7s7_w",videoTitle:"PostgreSQL Indexing Deep Dive — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"B-Tree internals, index selectivity, partial indexes, covering indexes, GIN, EXPLAIN ANALYZE reading"},{hour:2,label:"Code Lab",desc:"Identify slow queries with pg_stat_statements, add correct indexes, verify 10x+ improvement"},{hour:3,label:"Debug & Review",desc:"Create 1M row dataset, benchmark before/after each index, document reasoning"}],practiceTask:"Performance tune a 5M row posts table: add indexes to make all queries < 10ms. Use EXPLAIN ANALYZE before/after. Document why each index was chosen. Must include: partial, covering, GIN indexes.",referenceNotes:`-- INDEX CHEATSHEET\n-- B-Tree (default): =, <, >, BETWEEN, LIKE 'prefix%'\nCREATE INDEX idx_posts_user_date ON posts(user_id, published_at DESC);\n-- Covering (include data cols to avoid table fetch)\nCREATE INDEX idx_posts_list ON posts(status, published_at DESC) INCLUDE (id, title, views);\n-- Partial (index only subset — much smaller & faster)\nCREATE INDEX idx_posts_active ON posts(published_at) WHERE status='published' AND deleted_at IS NULL;\n-- GIN for arrays & JSONB\nCREATE INDEX idx_posts_tags ON posts USING GIN(tags);\nCREATE INDEX idx_products_meta ON products USING GIN(metadata);\n-- Full-text search\nADD COLUMN tsv TSVECTOR GENERATED ALWAYS AS (\n  setweight(to_tsvector('english', coalesce(title,'')), 'A') || setweight(to_tsvector('english', coalesce(content,'')), 'B')\n) STORED;\nCREATE INDEX idx_posts_fts ON posts USING GIN(tsv);\n-- Create CONCURRENTLY (no lock!)\nCREATE INDEX CONCURRENTLY idx_name ON table(col);` },
      { id:"w7d4",day:46,title:"Transactions, ACID & Isolation Levels",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=pomxJOFVcQs",videoTitle:"Database ACID Properties — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"ACID properties, isolation levels (Read Committed/Repeatable Read/Serializable), pessimistic vs optimistic locking"},{hour:2,label:"Code Lab",desc:"Implement payment system with transactions. Prevent double-spend. Test concurrent requests."},{hour:3,label:"Debug & Review",desc:"Simulate deadlocks, detect with pg_locks, test each isolation level with concurrent sessions"}],practiceTask:"Build a seat reservation system (concert tickets). Prevent double-booking under 100 concurrent users. Use transactions + SELECT FOR UPDATE + optimistic locking. Prove with load test: zero double-bookings.",referenceNotes:`-- TRANSACTIONS & LOCKING\nBEGIN;\nSET TRANSACTION ISOLATION LEVEL REPEATABLE READ;\n-- Pessimistic lock (block other readers)\nSELECT balance FROM accounts WHERE id = $1 FOR UPDATE;\nUPDATE accounts SET balance = balance - $2 WHERE id = $1;\nCOMMIT;\n-- Optimistic locking (detect conflict, retry)\nUPDATE posts SET title=$1, version=version+1\nWHERE id=$2 AND version=$3;\n-- If rowcount=0: version mismatch → retry\n-- Isolation levels:\n-- READ COMMITTED: default PG. Each statement sees latest committed.\n-- REPEATABLE READ: same rows same result within transaction.\n-- SERIALIZABLE: strongest. Acts as if transactions ran serially.\n-- Deadlock prevention: always acquire locks in same ORDER\n-- Advisory locks (app-level mutex)\nSELECT pg_try_advisory_lock(hashtext('generate-report'));` },
      { id:"w7d5",day:47,title:"PostgreSQL Advanced: JSONB, Arrays & FTS",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=d8GmMSqvGrQ",videoTitle:"PostgreSQL JSONB Deep Dive",tasks:[{hour:1,label:"Theory",desc:"JSONB operators, GIN indexes on JSONB, arrays, LATERAL JOIN, materialized views, pg_trgm"},{hour:2,label:"Code Lab",desc:"Build product catalog with JSONB attributes. Full-text search with weighting. Fuzzy search."},{hour:3,label:"Debug & Review",desc:"Compare JSONB vs normalized for same query, benchmark GIN index, test LATERAL vs subquery"}],practiceTask:"Build an Airbnb-style property search: JSONB for amenities, full-text search on description, price range, location radius. Filter by any combination. All queries < 50ms on 100k properties.",referenceNotes:`-- JSONB & FULL TEXT SEARCH\n-- JSONB operators\nSELECT name, metadata->>'brand' AS brand, metadata->'cpu'->>'cores' AS cores\nFROM products\nWHERE metadata @> '{"tags":["electronics"]}'::jsonb  -- contains\n  AND metadata ? 'gpu'                               -- key exists\n  AND (metadata->>'price')::numeric < 1000;\n-- Arrays\nSELECT * FROM posts WHERE 'react' = ANY(tags);\nSELECT * FROM posts WHERE tags && ARRAY['react','vue'];   -- overlap\nSELECT * FROM posts WHERE tags @> ARRAY['react','hooks']; -- contains all\n-- Full-text search with ranking\nSELECT title, ts_rank(tsv, query) AS rank,\n  ts_headline('english', content, query) AS snippet\nFROM posts, to_tsquery('english', 'react:* & hooks') query\nWHERE tsv @@ query ORDER BY rank DESC;\n-- Fuzzy (typo tolerance)\nCREATE EXTENSION pg_trgm;\nSELECT * FROM posts ORDER BY title <-> 'javascrpt' LIMIT 5;` },
      { id:"w7d6",day:48,title:"Database Patterns: Soft Deletes, Audit Logs & RLS",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=HXV3zeQKqGY",videoTitle:"Production DB Patterns — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"Soft deletes (partial indexes), audit log triggers, row-level security, temporal tables, ltree"},{hour:2,label:"Code Lab",desc:"Add soft deletes to blog DB, implement universal audit log trigger, add RLS for multi-tenancy"},{hour:3,label:"Debug & Review",desc:"Verify triggers fire on all operations, test RLS with different user sessions"}],practiceTask:"Add production patterns to e-commerce DB: soft deletes with partial indexes, trigger-based audit log for orders/payments, row-level security so users only see their own data. Test with multiple roles.",referenceNotes:`-- AUDIT LOG TRIGGER\nCREATE TABLE audit_log (\n  id BIGSERIAL PRIMARY KEY, table_name VARCHAR(50), record_id UUID,\n  action VARCHAR(10), old_data JSONB, new_data JSONB,\n  changed_by UUID, changed_at TIMESTAMPTZ DEFAULT NOW()\n);\nCREATE OR REPLACE FUNCTION audit_trigger() RETURNS TRIGGER AS \$\$\nBEGIN\n  INSERT INTO audit_log (table_name, record_id, action, old_data, new_data)\n  VALUES (TG_TABLE_NAME, COALESCE(NEW.id, OLD.id), TG_OP,\n    CASE WHEN TG_OP != 'INSERT' THEN row_to_json(OLD) END,\n    CASE WHEN TG_OP != 'DELETE' THEN row_to_json(NEW) END);\n  RETURN NEW;\nEND; \$\$ LANGUAGE plpgsql;\n-- Row-Level Security\nALTER TABLE posts ENABLE ROW LEVEL SECURITY;\nCREATE POLICY user_posts ON posts FOR ALL\n  USING (user_id = current_setting('app.user_id')::uuid);` },
      { id:"w7d7",day:49,title:"Week 7 Project: High-Performance Database",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=ztHopE5Wnpc",videoTitle:"Complete SQL Project — freeCodeCamp",tasks:[{hour:1,label:"Design",desc:"Design SaaS multi-tenant DB: shared schema with tenant_id, proper normalization, all indexes planned"},{hour:2,label:"Implement & Seed",desc:"Create tables, triggers, indexes, RLS. Seed with 1M rows using generate_series."},{hour:3,label:"Benchmark",desc:"pgbench, pg_stat_statements, optimize until all queries < 50ms"}],practiceTask:"Design a multi-tenant SaaS project management DB (like Linear). 1M tasks per tenant. Achieve: < 1ms lookups, < 50ms list queries, < 100ms aggregations. Full audit log. RLS for tenant isolation.",referenceNotes:`-- MULTI-TENANT SAAS DB\nCREATE TABLE tenants (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), subdomain VARCHAR(63) UNIQUE NOT NULL, plan VARCHAR(20) DEFAULT 'free');\nCREATE TABLE users (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id UUID NOT NULL REFERENCES tenants(id), email VARCHAR(255), UNIQUE(tenant_id, email));\n-- RLS policy\nCREATE POLICY tenant_isolation ON users FOR ALL\n  USING (tenant_id = current_setting('app.tenant_id')::uuid);\n-- Partial index per tenant pattern\nCREATE INDEX idx_users_active ON users(tenant_id, email) WHERE deleted_at IS NULL;\n-- Seed 1M rows\nINSERT INTO tasks (id, tenant_id, title, status)\nSELECT gen_random_uuid(), (SELECT id FROM tenants LIMIT 1), 'Task '||i, 'todo'\nFROM generate_series(1, 1000000) AS i;` }
    ]
  },
  {
    week: 8, weekTitle: "SQL Advanced: Migrations, ORMs & Performance",
    days: [
      { id:"w8d1",day:50,title:"N+1 Problem, Query Optimization & pg_stat_statements",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=uCbFMZYQbxE",videoTitle:"N+1 Query Problem — Web Dev Simplified",tasks:[{hour:1,label:"Theory",desc:"N+1 detection, batch loading, DataLoader pattern, EXPLAIN ANALYZE output, pg_stat_statements"},{hour:2,label:"Code Lab",desc:"Fix N+1 in social media feed: before 1000ms for 20 posts, after < 10ms"},{hour:3,label:"Debug & Review",desc:"Set up pg_stat_statements, identify top 5 slowest queries, optimize each"}],practiceTask:"Given a social media app with N+1 queries: fix ALL N+1 issues. Target: feed of 20 posts with author/likes/comments in ONE query. Prove < 10ms with EXPLAIN ANALYZE. Document SQL used.",referenceNotes:`-- N+1 SOLUTIONS\n-- BAD: N+1 (1 query for posts + N for each author)\nSELECT * FROM posts LIMIT 20; -- then for each: SELECT * FROM users WHERE id = ?\n-- GOOD: Single JOIN\nSELECT p.*, u.name, u.avatar,\n  COUNT(DISTINCT l.id) AS like_count,\n  COUNT(DISTINCT c.id) AS comment_count\nFROM posts p\nJOIN users u ON p.user_id = u.id\nLEFT JOIN likes l ON l.post_id = p.id\nLEFT JOIN comments c ON c.post_id = p.id\nWHERE p.status = 'published'\nGROUP BY p.id, u.name, u.avatar\nORDER BY p.published_at DESC LIMIT 20;\n-- DataLoader (Node.js batch)\nconst authorLoader = new DataLoader(async userIds => {\n  const users = await pool.query('SELECT * FROM users WHERE id = ANY($1)', [userIds]);\n  return userIds.map(id => users.rows.find(u => u.id === id));\n});` },
      { id:"w8d2",day:51,title:"Database Migrations: Zero-Downtime Patterns",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=tbUEWVKfJD4",videoTitle:"Database Migrations Best Practices",tasks:[{hour:1,label:"Theory",desc:"Expand/contract pattern, safe ALTER TABLE, concurrent index creation, backward compatibility"},{hour:2,label:"Code Lab",desc:"Write 10 zero-downtime migrations: add columns safely, rename with dual-write, add indexes concurrently"},{hour:3,label:"Debug & Review",desc:"Test migration rollback, simulate table lock on large table, measure migration time"}],practiceTask:"Migrate a 10M row schema to new design with zero downtime: rename 3 columns, add 2 tables, drop 1, add 5 indexes. Use expand/contract. Test on staging. Document each step with timing.",referenceNotes:`-- ZERO-DOWNTIME MIGRATION PATTERNS\n-- ❌ UNSAFE: locks table on large datasets\nALTER TABLE posts ADD COLUMN published BOOLEAN NOT NULL DEFAULT false;\n-- ✅ SAFE: Step 1 — add nullable (instant, no lock)\nALTER TABLE posts ADD COLUMN published BOOLEAN;\n-- Step 2 — backfill in batches (no lock)\nUPDATE posts SET published = (status='published') WHERE published IS NULL AND id IN (\n  SELECT id FROM posts WHERE published IS NULL LIMIT 10000\n); -- loop until done\n-- Step 3 — add NOT NULL (instant on PG 15+ if no NULLs)\nALTER TABLE posts ALTER COLUMN published SET NOT NULL;\n-- Create index CONCURRENTLY (no write lock!)\nCREATE INDEX CONCURRENTLY idx_posts_published ON posts(published_at) WHERE published = true;\n-- Drop safely (after app deployed without old column reference)\nALTER TABLE posts DROP COLUMN old_status;` },
      { id:"w8d3",day:52,title:"Prisma ORM: Type-Safe Database Access",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=RebA5J-rlwg",videoTitle:"Prisma Full Course — freeCodeCamp",tasks:[{hour:1,label:"Theory",desc:"Prisma schema, relations, migrations vs db push, select vs include, $queryRaw, transactions"},{hour:2,label:"Code Lab",desc:"Migrate blog API from raw pg to Prisma. Zero N+1. Keep all tests passing."},{hour:3,label:"Debug & Review",desc:"Prisma Studio, log:['query'], identify over-fetching, use select to fix"}],practiceTask:"Build a type-safe blog API using Prisma + TypeScript: all relations, migrations, seeding. Handle: cursor pagination, full-text search ($queryRaw), nested create/update. Zero N+1. Prisma validate in CI.",referenceNotes:`// PRISMA CHEATSHEET\n// schema.prisma\nmodel Post {\n  id        String   @id @default(uuid())\n  title     String\n  content   String\n  status    Status   @default(DRAFT)\n  author    User     @relation(fields:[authorId], references:[id])\n  authorId  String\n  tags      Tag[]    @relation("PostTags")\n  @@index([authorId, createdAt(sort:Desc)])\n  @@fulltext([title, content])\n}\n// Efficient query\nconst posts = await prisma.post.findMany({\n  where: { status:'PUBLISHED', author:{ deletedAt:null } },\n  select: { id:true, title:true, author:{ select:{ name:true } }, _count:{ select:{ comments:true } } },\n  orderBy: { createdAt:'desc' },\n  take: 20, skip: (page-1)*20,\n});\n// Transaction\nawait prisma.$transaction(async tx => {\n  const order = await tx.order.create({ data: orderData });\n  await tx.inventory.update({ where:{ productId:item.id }, data:{ quantity:{ decrement:item.qty } } });\n});` },
      { id:"w8d4",day:53,title:"Connection Pooling, Read Replicas & Partitioning",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=2BfU8FHKFz4",videoTitle:"PostgreSQL Scaling — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"PgBouncer modes, connection pool sizing, read replica routing, table partitioning, sharding"},{hour:2,label:"Code Lab",desc:"Set up PgBouncer between Node.js and PostgreSQL. Route reads to replica. Partition events table."},{hour:3,label:"Debug & Review",desc:"Simulate 1000 concurrent connections, test failover, verify partition pruning in EXPLAIN"}],practiceTask:"Scale blog DB for 10,000 concurrent users: PgBouncer pooling, read replica routing (reads to replica, writes to primary), events table partitioned by month. Load test and prove improvement.",referenceNotes:`-- CONNECTION POOLING & SCALING\n-- PgBouncer config\n[pgbouncer]\npool_mode = transaction  -- best for short-lived requests\nmax_client_conn = 1000\ndefault_pool_size = 25\nreserve_pool_size = 5\n-- Node.js pool sizing formula: (num_cores * 2) + 1\nconst pool = new Pool({ max:9, idleTimeoutMillis:10000, connectionTimeoutMillis:3000 });\n-- Read replica routing\nconst primary = new Pool({ host:'db-primary' });\nconst replica  = new Pool({ host:'db-replica' });\nasync function query(sql, params, write=false) {\n  return (write ? primary : replica).query(sql, params);\n}\n-- Partitioning\nCREATE TABLE events (id UUID, created_at TIMESTAMPTZ, data JSONB) PARTITION BY RANGE (created_at);\nCREATE TABLE events_2024 PARTITION OF events FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');\nCREATE TABLE events_2025 PARTITION OF events FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');` },
      { id:"w8d5",day:54,title:"Backup, Recovery & High Availability",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=ZSWKJaEQxOo",videoTitle:"PostgreSQL Backup Strategies — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"pg_dump vs pg_basebackup, WAL archiving, PITR, streaming replication, RTO vs RPO"},{hour:2,label:"Code Lab",desc:"Set up automated S3 backup script, WAL archiving, test full PITR recovery"},{hour:3,label:"Debug & Review",desc:"Simulate disaster: corrupt DB, restore, verify data integrity, measure RTO"}],practiceTask:"Set up complete backup strategy: daily full backup to S3, WAL streaming for < 1min RPO, weekly automated restore test to verify backups work. Document recovery procedure. Test RTO < 10 minutes.",referenceNotes:`-- POSTGRESQL BACKUP\n-- Logical backup (portable)\npg_dump -Fc -Z 9 myapp > backup_\$(date +%Y%m%d).dump\npg_restore -j 4 -d myapp backup.dump  -- 4 parallel workers\n-- Physical backup\npg_basebackup -D /backups -Fp -Xs -P -R\n-- WAL archiving (postgresql.conf)\n# wal_level = replica\n# archive_mode = on\n# archive_command = 'aws s3 cp %p s3://wal-archive/%f'\n-- PITR recovery\n# restore_command = 'aws s3 cp s3://wal-archive/%f %p'\n# recovery_target_time = '2024-06-15 14:30:00 UTC'\n# recovery_target_action = 'promote'\n-- Automated backup script\n#!/bin/bash\npg_dump -Fc myapp | aws s3 cp - s3://backups/myapp_\$(date +%Y%m%d_%H%M).dump\n# Prune: keep 30 days\naws s3 ls s3://backups/ | sort | head -n -30 | awk '{print \$4}' | xargs -I{} aws s3 rm s3://backups/{}` },
      { id:"w8d6",day:55,title:"Recursive CTEs, Stored Procedures & Triggers",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=7hIrSMIuqg8",videoTitle:"Recursive SQL & Triggers — freeCodeCamp",tasks:[{hour:1,label:"Theory",desc:"Recursive CTE base/recursive case, cycle prevention, PL/pgSQL functions, BEFORE/AFTER triggers"},{hour:2,label:"Code Lab",desc:"Build category tree traversal, org chart, comment threading with recursive CTE"},{hour:3,label:"Debug & Review",desc:"Test infinite recursion guards, benchmark vs ltree, test trigger firing order"}],practiceTask:"Build Reddit-like comment system: unlimited nesting with recursive CTE, sort by 'hot' score (Wilson confidence interval), collapse subtrees. All in one query. 60fps render with 100 nested levels.",referenceNotes:`-- RECURSIVE CTE\nWITH RECURSIVE comment_tree AS (\n  -- Base: top-level comments\n  SELECT id, content, parent_id, user_id, 0 AS depth, ARRAY[id] AS path\n  FROM comments WHERE post_id=$1 AND parent_id IS NULL\n  UNION ALL\n  -- Recursive: replies\n  SELECT c.id, c.content, c.parent_id, c.user_id, ct.depth+1, ct.path || c.id\n  FROM comments c\n  JOIN comment_tree ct ON ct.id = c.parent_id\n  WHERE ct.depth < 10  -- prevent infinite\n)\nSELECT * FROM comment_tree ORDER BY path;\n-- PL/pgSQL function\nCREATE OR REPLACE FUNCTION update_post_stats(post_id UUID)\nRETURNS VOID AS \$\$\nDECLARE like_count INT; comment_count INT;\nBEGIN\n  SELECT COUNT(*) INTO like_count    FROM likes    WHERE post_id = update_post_stats.post_id;\n  SELECT COUNT(*) INTO comment_count FROM comments WHERE post_id = update_post_stats.post_id;\n  UPDATE posts SET likes_count=like_count, comments_count=comment_count WHERE id=post_id;\nEND;\n\$\$ LANGUAGE plpgsql;` },
      { id:"w8d7",day:56,title:"Week 8 Project: Analytics Platform",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=ihGKQRjVCCI",videoTitle:"Database Analytics Platform — freeCodeCamp",tasks:[{hour:1,label:"Design Star Schema",desc:"Design fact and dimension tables for e-commerce analytics warehouse. Plan ETL strategy."},{hour:2,label:"Build ETL & Reports",desc:"Implement OLTP→ETL pipeline, star schema, materialized views, 10 business reports"},{hour:3,label:"Benchmark & Connect",desc:"Run pgbench, all reports < 200ms, connect to Metabase/Grafana for visualization"}],practiceTask:"Build a complete analytics platform: OLTP → ETL pipeline → Data Warehouse with star schema → 10 business reports (MRR, churn, LTV, top products, CAC, retention cohorts). Connect to Metabase.",referenceNotes:`-- ANALYTICS STAR SCHEMA\nCREATE TABLE fact_orders (order_id UUID, user_id UUID, product_id UUID, date_id INT, quantity INT, revenue NUMERIC, cost NUMERIC);\nCREATE TABLE dim_date (date_id INT PRIMARY KEY, full_date DATE, year INT, quarter INT, month INT, week INT, day INT, is_weekend BOOLEAN);\n-- Materialized view for fast analytics\nCREATE MATERIALIZED VIEW mv_revenue_monthly AS\nSELECT d.year, d.month, p.category, SUM(f.revenue) AS revenue, COUNT(DISTINCT f.user_id) AS buyers\nFROM fact_orders f JOIN dim_date d ON f.date_id=d.date_id JOIN dim_product p ON f.product_id=p.id\nGROUP BY d.year, d.month, p.category WITH DATA;\nCREATE UNIQUE INDEX ON mv_revenue_monthly(year, month, category);\n-- Schedule refresh (pg_cron)\nSELECT cron.schedule('refresh-analytics', '0 3 * * *', \$\$REFRESH MATERIALIZED VIEW CONCURRENTLY mv_revenue_monthly;\$\$);` }
    ]
  },
  {
    week: 9, weekTitle: "SQL Analytics, Time-Series & Advanced Queries",
    days: [
      { id:"w9d1",day:57,title:"Advanced Window Functions & Analytics",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=Ww71knvhQ-s",videoTitle:"SQL Window Functions — freeCodeCamp",tasks:[{hour:1,label:"Theory",desc:"Frame clauses (ROWS/RANGE), PERCENT_RANK, NTILE, CUME_DIST, moving averages, cohort analysis"},{hour:2,label:"Code Lab",desc:"Build analytics suite: cohort retention, funnel analysis, revenue attribution, churn prediction"},{hour:3,label:"Debug & Review",desc:"Optimize with materialized views, test with 10M row dataset, visualize in Grafana"}],practiceTask:"Build SaaS analytics in SQL: MRR by cohort (window functions), weekly churn rate, feature adoption funnel (CASE+SUM), 90-day LTV by acquisition channel. All as queryable SQL views.",referenceNotes:`-- ANALYTICS WINDOW FUNCTIONS\n-- Running total + 7-day moving average\nSELECT date, revenue,\n  SUM(revenue) OVER (ORDER BY date ROWS UNBOUNDED PRECEDING) AS running_total,\n  AVG(revenue) OVER (ORDER BY date ROWS 6 PRECEDING)         AS moving_avg_7d,\n  revenue - LAG(revenue) OVER (ORDER BY date)                AS day_over_day_diff\nFROM daily_revenue;\n-- Cohort retention\nWITH cohorts AS (SELECT user_id, DATE_TRUNC('month', created_at) AS cohort FROM users),\nactivity AS (SELECT user_id, DATE_TRUNC('month', created_at) AS active_month FROM sessions)\nSELECT c.cohort, EXTRACT(MONTH FROM AGE(a.active_month, c.cohort)) AS months_since,\n  COUNT(DISTINCT a.user_id) * 100.0 / COUNT(DISTINCT c.user_id) AS retention_pct\nFROM cohorts c LEFT JOIN activity a USING (user_id)\nGROUP BY c.cohort, months_since ORDER BY c.cohort, months_since;` },
      { id:"w9d2",day:58,title:"Full-Text Search & Fuzzy Matching",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=szfUbzsKvtE",videoTitle:"PostgreSQL Full-Text Search — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"tsvector/tsquery, weighting (A-D), stored generated columns, pg_trgm fuzzy search, similarity ranking"},{hour:2,label:"Code Lab",desc:"Add FTS to blog API: ranked results, snippet extraction, typo tolerance, faceted filtering"},{hour:3,label:"Debug & Review",desc:"Test search quality, measure relevance, benchmark vs ILIKE on 1M posts"}],practiceTask:"Build a documentation search engine using PostgreSQL FTS: ranked results, highlighted snippets, typo tolerance (pg_trgm), filter by section/date/author, search analytics. All queries < 50ms.",referenceNotes:`-- FULL-TEXT SEARCH\n-- Generated column (auto-updated)\nALTER TABLE posts ADD COLUMN tsv TSVECTOR GENERATED ALWAYS AS (\n  setweight(to_tsvector('english', coalesce(title,'')), 'A') ||\n  setweight(to_tsvector('english', coalesce(content,'')), 'B')\n) STORED;\nCREATE INDEX idx_posts_tsv ON posts USING GIN(tsv);\n-- Ranked search with snippet\nSELECT title, ts_rank(tsv, query) AS rank,\n  ts_headline('english', content, query, 'MaxWords=50,StartSel=<mark>,StopSel=</mark>') AS snippet\nFROM posts, to_tsquery('english', 'react:* & hooks') query\nWHERE tsv @@ query ORDER BY rank DESC LIMIT 10;\n-- Fuzzy (pg_trgm — handles typos)\nCREATE EXTENSION pg_trgm;\nCREATE INDEX idx_title_trgm ON posts USING GIN(title gin_trgm_ops);\nSELECT title, title <-> 'javascrpt' AS dist FROM posts ORDER BY dist LIMIT 5;` },
      { id:"w9d3",day:59,title:"TimescaleDB & Time-Series Data",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=wXZq1Ue0VwM",videoTitle:"TimescaleDB Tutorial — Timescale",tasks:[{hour:1,label:"Theory",desc:"Hypertables, chunk time intervals, compression policies, continuous aggregates, data retention"},{hour:2,label:"Code Lab",desc:"IoT sensor platform: ingest 1M readings/day, time_bucket queries, continuous aggregates"},{hour:3,label:"Debug & Review",desc:"Benchmark vs regular PG for same queries, verify compression ratios, test continuous agg freshness"}],practiceTask:"Build a server monitoring platform (Datadog-like): CPU/memory/disk metrics every 10 seconds in TimescaleDB, rolling averages, threshold alerting, 90-day retention policy, Grafana dashboard.",referenceNotes:`-- TIMESCALEDB\nCREATE EXTENSION IF NOT EXISTS timescaledb;\n-- Hypertable (auto-partitioned by time)\nCREATE TABLE metrics (time TIMESTAMPTZ NOT NULL, device_id UUID, metric VARCHAR(50), value DOUBLE PRECISION);\nSELECT create_hypertable('metrics', 'time', chunk_time_interval => INTERVAL '1 day');\n-- Compression (space savings)\nALTER TABLE metrics SET (timescaledb.compress, timescaledb.compress_segmentby='device_id', timescaledb.compress_orderby='time DESC');\nSELECT add_compression_policy('metrics', INTERVAL '7 days');\n-- Time-bucket query\nSELECT time_bucket('1 hour', time) AS hour, device_id, AVG(value), MAX(value)\nFROM metrics WHERE time > NOW()-INTERVAL '24h' AND device_id=$1\nGROUP BY hour, device_id ORDER BY hour;\n-- Continuous aggregate\nCREATE MATERIALIZED VIEW metrics_hourly WITH (timescaledb.continuous) AS\nSELECT time_bucket('1h', time) AS hour, device_id, AVG(value) FROM metrics GROUP BY 1,2;` },
      { id:"w9d4",day:60,title:"ETL Pipelines & Data Warehousing",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=OIllvfK4ZrU",videoTitle:"ETL Pipelines — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"UPSERT patterns, staging tables, FDW, CDC (Change Data Capture), idempotent ETL"},{hour:2,label:"Code Lab",desc:"Build nightly ETL: extract from CSV, validate, transform, load with UPSERT, log metrics"},{hour:3,label:"Debug & Review",desc:"Test data quality checks, simulate failed imports, verify idempotency (run twice = same)"}],practiceTask:"Build a data warehouse ETL: extract orders from OLTP, transform (join dimensions, compute metrics), load to warehouse. Schedule with pg_cron. Handle incremental loads (only changed records).",referenceNotes:`-- ETL PATTERNS\n-- UPSERT (INSERT ... ON CONFLICT)\nINSERT INTO products (id, sku, price, updated_at)\nVALUES ($1,$2,$3,NOW())\nON CONFLICT (sku) DO UPDATE\n  SET price=EXCLUDED.price, updated_at=NOW()\n  WHERE products.updated_at < EXCLUDED.updated_at;\n-- Batch UPSERT using UNNEST\nINSERT INTO products (id, sku, price) SELECT UNNEST($1::uuid[]), UNNEST($2::text[]), UNNEST($3::numeric[])\nON CONFLICT (sku) DO UPDATE SET price=EXCLUDED.price;\n-- Staging table pattern\nCREATE TEMP TABLE staging LIKE products INCLUDING DEFAULTS;\n\\COPY staging FROM 'products.csv' CSV HEADER;\nSELECT * FROM staging WHERE price <= 0; -- validate\nINSERT INTO products SELECT * FROM staging ON CONFLICT (sku) DO UPDATE SET price=EXCLUDED.price;\n-- FDW (query remote DB)\nCREATE EXTENSION postgres_fdw;\nCREATE FOREIGN TABLE remote_orders (id UUID, status TEXT) SERVER remote_db;` },
      { id:"w9d5",day:61,title:"PostgreSQL Monitoring & Performance Tuning",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=9OtjfZnW76I",videoTitle:"PostgreSQL Performance Tuning — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"pg_stat_statements, pg_stat_user_tables, autovacuum, bloat, checkpoint tuning, work_mem"},{hour:2,label:"Code Lab",desc:"Set up PgHero/pgBadger for monitoring, tune autovacuum, identify and fix table bloat"},{hour:3,label:"Debug & Review",desc:"VACUUM ANALYZE, check bloat percentage, tune work_mem for sort operations"}],practiceTask:"Tune a PostgreSQL server for a blog workload: analyze pg_stat_statements for top 10 slow queries, fix each, tune autovacuum settings, set work_mem for complex sorts, achieve < 5ms p95 for all reads.",referenceNotes:`-- POSTGRESQL MONITORING\n-- Slow queries\nSELECT query, calls, mean_exec_time, rows FROM pg_stat_statements\nORDER BY mean_exec_time DESC LIMIT 10;\n-- Table bloat\nSELECT schemaname, tablename, pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size\nFROM pg_tables ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;\n-- Index usage\nSELECT schemaname, tablename, indexname, idx_scan, idx_tup_read\nFROM pg_stat_user_indexes ORDER BY idx_scan;\n-- Unused indexes (idx_scan=0 after >1 week)\nSELECT indexname FROM pg_stat_user_indexes WHERE idx_scan=0 AND indexname NOT LIKE '%pkey';\n-- Config tuning (postgresql.conf)\n-- work_mem = 64MB          (for complex sorts)\n-- maintenance_work_mem = 256MB  (for VACUUM, CREATE INDEX)\n-- effective_cache_size = 8GB   (help planner\n-- shared_buffers = 2GB         (25% of RAM)` },
      { id:"w9d6",day:62,title:"Database Testing & Migration Strategies",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=ok5H4MkFnDs",videoTitle:"Database Testing — Hussein Nasser",tasks:[{hour:1,label:"Theory",desc:"Test database strategies, snapshot testing, migration testing, data contracts, pgtap"},{hour:2,label:"Code Lab",desc:"Write pgtap tests for functions/triggers/constraints. CI pipeline that tests migrations."},{hour:3,label:"Debug & Review",desc:"Test migration rollback on staging, verify no orphaned records, check constraint coverage"}],practiceTask:"Write a complete pgtap test suite: test all triggers fire correctly, all constraints prevent bad data, all functions return correct results. Add to CI: fail if any migration breaks existing tests.",referenceNotes:`-- PGTAP TESTS\nCREATE EXTENSION pgtap;\n-- Test constraint\nSELECT throws_ok(\n  \$\$INSERT INTO users (email) VALUES ('invalid')\$\$,\n  '23514', 'new row violates check constraint',\n  'email check constraint works'\n);\n-- Test trigger\nSELECT lives_ok(\$\$UPDATE posts SET title='New' WHERE id='...'\$\$, 'update works');\nSELECT isnt(updated_at, created_at, 'updated_at trigger fired') FROM posts WHERE id='...';\n-- Test function\nSELECT ok(calculate_discount(100, 'SAVE10') = 90, '10% discount applied');\n-- Rollback test\nBEGIN;\n  SELECT plan(3);\n  SELECT ok(...);\n  SELECT finish();\nROLLBACK; -- leave DB clean` },
      { id:"w9d7",day:63,title:"Week 9 Project: Complete Database Platform",techStack:"sql",completed:false,videoUrl:"https://www.youtube.com/watch?v=dU_jMaEnHGg",videoTitle:"Complete DB Platform — Fireship",tasks:[{hour:1,label:"Design",desc:"Multi-database architecture: OLTP (PostgreSQL), Time-series (TimescaleDB), Cache (Redis)"},{hour:2,label:"Build",desc:"News site: 1M articles, full-text search, TimescaleDB for analytics events, Redis cache"},{hour:3,label:"Benchmark",desc:"10,000 concurrent readers, < 5ms article read p95, < 50ms search, full Grafana dashboard"}],practiceTask:"Build a high-performance news site backend: 1M articles, full-text search, TimescaleDB for pageview analytics, Redis cache. 10,000 concurrent readers. < 5ms reads. Complete Grafana observability dashboard.",referenceNotes:`-- COMPLETE DATABASE STACK\n-- PostgreSQL: articles, users, comments\n-- TimescaleDB: pageview events (1M/day)\n-- Redis: article cache (5 min TTL), trending (sorted set)\n\n-- Trending articles using Redis ZSET\nREDIS> ZADD trending:today 1000 article-uuid-1\nREDIS> ZINCRBY trending:today 1 article-uuid-1\nREDIS> ZREVRANGE trending:today 0 9 WITHSCORES\n\n-- Combined query: article + view count\nSELECT a.*, SUM(e.view_count) AS views_24h\nFROM articles a\nJOIN (\n  SELECT article_id, COUNT(*) AS view_count\n  FROM pageview_events WHERE time > NOW()-INTERVAL '24h'\n  GROUP BY article_id\n) e ON e.article_id = a.id\nWHERE a.tsv @@ to_tsquery($1)\nORDER BY views_24h DESC, ts_rank(a.tsv, to_tsquery($1)) DESC\nLIMIT 20;` }
    ]
  },
  {
    week: 10, weekTitle: "PHP 8.x: Modern Syntax, OOP & REST APIs",
    days: [
      { id:"w10d1",day:64,title:"PHP 8.x: Named Args, Enums, Match & Fibers",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=U2lQWR6uIuo",videoTitle:"PHP 8 Full Course — freeCodeCamp",tasks:[{hour:1,label:"Theory",desc:"Named arguments, match expression, enums, fibers, readonly properties, intersection types, first-class callables"},{hour:2,label:"Code Lab",desc:"Refactor PHP 7 codebase to PHP 8.3: strict types, enums, readonly, match expressions"},{hour:3,label:"Debug & Review",desc:"declare(strict_types=1), PHPStan level 9, fix all type errors"}],practiceTask:"Build a strongly-typed money transfer system in PHP 8.3: enums for Currency/Status, readonly DTOs, match expressions, intersection types. Zero PHPStan errors at level 9. Full PHPUnit test suite.",referenceNotes:`<?php declare(strict_types=1);\n// PHP 8.x FEATURES\n// 1. Named arguments\nfunction createTag(string $tag, string $content, string $class=''): string {\n  return "<{$tag} class='{$class}'>{$content}</{$tag}>";\n}\necho createTag(content:'Hello', tag:'h1', class:'title');\n// 2. Enums (8.1)\nenum Status: string {\n  case Draft = 'draft'; case Published = 'published'; case Archived = 'archived';\n  public function label(): string { return match($this) { Status::Draft=>'Draft', Status::Published=>'Live', Status::Archived=>'Archive' }; }\n  public function isPublic(): bool { return $this === Status::Published; }\n}\n// 3. Match expression (strict, no fallthrough)\n$result = match(true) { $score >= 90 => 'A', $score >= 80 => 'B', default => 'C' };\n// 4. Readonly properties (8.1)\nclass Money { public function __construct(public readonly int $amount, public readonly string $currency) {} }\n// 5. Nullsafe operator\n$city = $user?->getAddress()?->getCity()?->getName() ?? 'Unknown';` },
      { id:"w10d2",day:65,title:"PHP OOP: Interfaces, Traits & Design Patterns",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=GpuQOsHAqUE",videoTitle:"PHP OOP Complete Guide — Traversy Media",tasks:[{hour:1,label:"Theory",desc:"Interface contracts, abstract classes, traits (conflict resolution), late static binding, magic methods"},{hour:2,label:"Code Lab",desc:"Build repository pattern: interfaces, abstract base, traits for timestamps, typed collections"},{hour:3,label:"Debug & Review",desc:"PHPUnit tests with mocked interfaces, test trait behavior, check interface compliance"}],practiceTask:"Build a full e-commerce domain in PHP 8.3: Product, Order, Customer, Cart entities. Interfaces for repos, traits for timestamps/soft-deletes, abstract base classes. All typed. 100% PHPUnit coverage.",referenceNotes:`<?php declare(strict_types=1);\n// INTERFACES\ninterface Repository {\n  public function findById(string $id): ?object;\n  public function findAll(int $limit, int $offset): array;\n  public function save(object $entity): void;\n  public function delete(string $id): bool;\n}\n// TRAITS\ntrait HasTimestamps {\n  private \\DateTimeImmutable $createdAt;\n  public function getCreatedAt(): \\DateTimeImmutable { return $this->createdAt; }\n  public function getDaysOld(): int { return $this->createdAt->diff(new \\DateTimeImmutable())->days; }\n}\ntrait SoftDeletes {\n  private ?\\DateTimeImmutable $deletedAt = null;\n  public function delete(): void { $this->deletedAt = new \\DateTimeImmutable(); }\n  public function isDeleted(): bool { return $this->deletedAt !== null; }\n}\n// ABSTRACT BASE\nabstract class BaseRepository implements Repository {\n  protected \\PDO $db;\n  abstract protected function tableName(): string;\n  public function findById(string $id): ?object {\n    $stmt = $this->db->prepare(\"SELECT * FROM {$this->tableName()} WHERE id = ?\");\n    $stmt->execute([$id]);\n    return $stmt->fetchObject() ?: null;\n  }\n}` },
      { id:"w10d3",day:66,title:"Composer, PSR Standards & PHP Ecosystem",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=I7qIe-i0YMk",videoTitle:"Composer & PSR Standards — Traversy Media",tasks:[{hour:1,label:"Theory",desc:"Composer classmap vs PSR-4, semantic versioning, PSR-7/11/15 standards, PHP CS Fixer, PHPStan"},{hour:2,label:"Code Lab",desc:"Set up project: Composer, PSR-4 autoloading, PHPStan, PHP CS Fixer, PHPUnit, Makefile"},{hour:3,label:"Debug & Review",desc:"composer audit, fix security issues, pre-commit hooks, set up GitHub Actions for PHP"}],practiceTask:"Create a publishable Composer package: type-safe HTTP client wrapper, PSR-7 compatible, PHPStan level 9, 100% test coverage, semantic versioning, published to Packagist. Full CI/CD.",referenceNotes:`// COMPOSER PROJECT SETUP\n// composer.json\n{\n  "require": { "php": "^8.2", "guzzlehttp/guzzle": "^7.0" },\n  "require-dev": { "phpunit/phpunit":"^11", "phpstan/phpstan":"^1.10", "squizlabs/php_codesniffer":"^3.0" },\n  "autoload": { "psr-4": { "App\\\\": "src/" } },\n  "autoload-dev": { "psr-4": { "App\\\\Tests\\\\": "tests/" } },\n  "scripts": { "test":"phpunit", "stan":"phpstan analyse --level=9 src", "fix":"phpcbf src" }\n}\n// phpstan.neon\nparameters:\n  level: 9\n  paths: [src]\n  strictRules: true\n// PSR-4: namespace maps to directory\nnamespace App\\Domain\\User;  // → src/Domain/User/\nclass UserRepository {} // → src/Domain/User/UserRepository.php\n// PSR-7: HTTP message interface (Request/Response)\n// PSR-11: Container interface (DI)\n// PSR-15: HTTP middleware` },
      { id:"w10d4",day:67,title:"PHP + MySQL/PostgreSQL: PDO & Query Builder",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=OEWXbpUMODk",videoTitle:"PHP PDO Complete Guide — Traversy Media",tasks:[{hour:1,label:"Theory",desc:"PDO vs MySQLi, prepared statements (SQL injection), transactions, fetch modes, error handling"},{hour:2,label:"Code Lab",desc:"Build PDO-based blog CRUD with transaction support, repository pattern, query builder"},{hour:3,label:"Debug & Review",desc:"Test SQL injection prevention, transaction rollback, connection pool behavior"}],practiceTask:"Build PHP blog CRUD with PDO: posts, comments, tags, likes. Prepared statements everywhere. Transaction for post creation (post + tags + activity log). PHPUnit integration tests with test DB.",referenceNotes:`<?php declare(strict_types=1);\n// PDO CONNECTION\n$pdo = new PDO(\n  dsn: 'mysql:host='.DB_HOST.';dbname='.DB_NAME.';charset=utf8mb4',\n  username: DB_USER, password: DB_PASS,\n  options: [\n    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n    PDO::ATTR_EMULATE_PREPARES   => false,\n  ]\n);\n// ALWAYS use parameterized queries\n$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ? AND deleted_at IS NULL');\n$stmt->execute([$email]);\n$user = $stmt->fetch();\n// Transaction\n$pdo->beginTransaction();\ntry {\n  $pdo->prepare('INSERT INTO posts (title,content,user_id) VALUES (?,?,?)')->execute([$title,$content,$userId]);\n  $postId = $pdo->lastInsertId();\n  foreach ($tags as $tagId) {\n    $pdo->prepare('INSERT INTO post_tags (post_id,tag_id) VALUES (?,?)')->execute([$postId,$tagId]);\n  }\n  $pdo->commit();\n} catch (\\Throwable $e) { $pdo->rollBack(); throw $e; }` },
      { id:"w10d5",day:68,title:"PHP REST APIs with Slim Framework",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=okz5bRqQkf0",videoTitle:"Slim 4 REST API — Traversy Media",tasks:[{hour:1,label:"Theory",desc:"Slim 4 architecture, PSR-15 middleware, PSR-11 DI container, route groups, request/response"},{hour:2,label:"Code Lab",desc:"Build REST API with Slim 4: JWT auth, CRUD, Respect\\Validation, centralized errors"},{hour:3,label:"Debug & Review",desc:"Postman collection, verify middleware ordering, error format consistency"}],practiceTask:"Build a Slim 4 REST API for task management: workspaces, projects, tasks, subtasks, assignments. Full auth (JWT + Sanctum-style tokens), pagination, filtering, sorting. PSR-15 middleware stack.",referenceNotes:`<?php declare(strict_types=1);\n// SLIM 4 SETUP\n$container = new \\DI\\Container();\n$app = AppFactory::createFromContainer($container);\n$app->addBodyParsingMiddleware();\n$app->addRoutingMiddleware();\n$app->addErrorMiddleware(false, true, true);\n// Route groups\n$app->group('/api/v1', function(RouteCollectorProxy $g) {\n  $g->post('/auth/login', LoginHandler::class);\n  $g->group('', function(RouteCollectorProxy $auth) {\n    $auth->get('/users',   ListUsersHandler::class);\n    $auth->get('/users/{id:[0-9a-f-]+}', GetUserHandler::class);\n  })->add(AuthMiddleware::class);\n});\n// Handler\nclass GetUserHandler {\n  public function __construct(private UserRepository $repo) {}\n  public function __invoke(Request $req, Response $res, array $args): Response {\n    $user = $this->repo->findById($args['id']);\n    if (!$user) { $res->getBody()->write(json_encode(['error'=>'Not Found'])); return $res->withStatus(404); }\n    $res->getBody()->write(json_encode($user));\n    return $res->withHeader('Content-Type','application/json');\n  }\n}` },
      { id:"w10d6",day:69,title:"PHP Testing: PHPUnit & Pest",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=k9ak_rv9X0Y",videoTitle:"PHP Testing — Traversy Media",tasks:[{hour:1,label:"Theory",desc:"PHPUnit vs Pest, mocks vs stubs vs fakes, data providers, code coverage with Xdebug"},{hour:2,label:"Code Lab",desc:"Test suite for blog API: mock-based unit tests, integration tests with test DB, API tests"},{hour:3,label:"Debug & Review",desc:"Achieve 80% coverage, CI threshold enforcement, analyze coverage HTML report"}],practiceTask:"Comprehensive test suite for Slim 4 API: PHPUnit mocks for all services, integration tests for all endpoints with separate test DB, data providers for validation. Pest for readability. 90%+ coverage.",referenceNotes:`<?php\n// PHPUNIT PATTERNS\nuse PHPUnit\\Framework\\TestCase;\nclass UserServiceTest extends TestCase {\n  private UserRepository $repo;\n  private EmailService $email;\n  private UserService $service;\n  protected function setUp(): void {\n    $this->repo  = $this->createMock(UserRepository::class);\n    $this->email = $this->createMock(EmailService::class);\n    $this->service = new UserService($this->repo, $this->email);\n  }\n  public function test_register_creates_user(): void {\n    $this->repo->expects($this->once())->method('findByEmail')->willReturn(null);\n    $this->repo->expects($this->once())->method('save')->willReturn(new User(1,'a@b.com','Alice'));\n    $this->email->expects($this->once())->method('sendWelcome');\n    $user = $this->service->register('a@b.com','password','Alice');\n    $this->assertEquals('a@b.com', $user->email);\n  }\n  public function test_register_throws_if_email_taken(): void {\n    $this->repo->method('findByEmail')->willReturn(new User(1,'x@x.com','X'));\n    $this->expectException(EmailAlreadyTakenException::class);\n    $this->service->register('x@x.com','pass','X');\n  }\n}` },
      { id:"w10d7",day:70,title:"Week 10 Project: PHP REST API with DDD",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=OD-0RFf-9F8",videoTitle:"PHP DDD REST API — Traversy Media",tasks:[{hour:1,label:"Architecture",desc:"DDD folder structure, CQRS with Command/Query buses, value objects, domain events"},{hour:2,label:"Build API",desc:"E-commerce API: products, cart, orders, payments, DDD + CQRS, Clean Architecture"},{hour:3,label:"Test & Deploy",desc:"Full test suite (PHPStan level 9, 85%+ coverage), Docker containerize, CI/CD, Fly.io deploy"}],practiceTask:"Build production PHP 8.3 e-commerce REST API with DDD + CQRS: product catalog, cart, checkout, order management, payment webhooks. PHPStan level 9. 85%+ test coverage. Docker + CI/CD deploy.",referenceNotes:`<?php declare(strict_types=1);\n// DDD + CQRS PATTERN\n// src/Domain/ — pure business logic (no framework)\n// src/Application/ — use cases (commands/queries)\n// src/Infrastructure/ — framework, DB, external services\n// src/Presentation/ — HTTP controllers\n\n// Command\nfinal class CreateOrderCommand {\n  public function __construct(\n    public readonly string $customerId,\n    public readonly array  $items,\n    public readonly string $currency,\n  ) {}\n}\n// Use Case\nclass CreateOrderCommandHandler {\n  public function __construct(\n    private OrderRepository $orders,\n    private ProductRepository $products,\n    private EventBus $eventBus,\n  ) {}\n  public function handle(CreateOrderCommand $cmd): Order {\n    $order = Order::create($cmd->customerId, $cmd->currency);\n    foreach ($cmd->items as $item) {\n      $product = $this->products->findById($item['id']);\n      $order->addItem($product, $item['qty']);\n    }\n    $this->orders->save($order);\n    $this->eventBus->publishAll($order->pullDomainEvents());\n    return $order;\n  }\n}` }
    ]
  },
  {
    week: 11, weekTitle: "Laravel: MVC, Eloquent & Advanced Features",
    days: [
      { id:"w11d1",day:71,title:"Laravel Setup, MVC & Routing",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=MFh0Fd7BsjE",videoTitle:"Laravel 11 Full Course — Traversy Media",tasks:[{hour:1,label:"Theory",desc:"Service container, route model binding, middleware groups, RESTful conventions, resource controllers"},{hour:2,label:"Code Lab",desc:"Blog API with full routing: apiResource, route groups, middleware, route model binding, scoping"},{hour:3,label:"Debug & Review",desc:"php artisan route:list, test all routes, verify middleware chain, route caching"}],practiceTask:"Build complete Laravel 11 blog API: users, posts, comments, tags, likes. ApiResource controllers, route model binding, scoped routes, policy authorization, form request validation. All 100% tested.",referenceNotes:`<?php\n// LARAVEL ROUTING\nRoute::prefix('v1')->group(function() {\n  Route::post('/auth/login', [AuthController::class, 'login']);\n  Route::middleware('auth:sanctum')->group(function() {\n    Route::apiResource('posts', PostController::class);\n    Route::apiResource('posts.comments', CommentController::class)->shallow();\n    Route::post('posts/{post}/like', [PostController::class, 'like']);\n  });\n});\n// Resource controller\nclass PostController extends Controller {\n  public function index(Request $request): JsonResponse {\n    $posts = Post::with(['author:id,name', 'tags'])\n      ->when($request->search, fn($q,$s) => $q->whereFullText(['title','content'], $s))\n      ->filter($request->only('tag','status','from','to'))\n      ->paginate(20)->withQueryString();\n    return response()->json(PostResource::collection($posts));\n  }\n  public function update(UpdatePostRequest $request, Post $post): JsonResponse {\n    $this->authorize('update', $post); // PolicyCheck\n    return new PostResource(tap($post)->update($request->validated()));\n  }\n}` },
      { id:"w11d2",day:72,title:"Eloquent ORM: Relations & Advanced Queries",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=KPQM4Nh1lhE",videoTitle:"Eloquent ORM Deep Dive — Laracasts",tasks:[{hour:1,label:"Theory",desc:"All Eloquent relations, eager loading, N+1 prevention, scopes, casts (enums), accessors/mutators"},{hour:2,label:"Code Lab",desc:"Model all blog relations, complex queries, withCount/withSum, prevent N+1, local scopes"},{hour:3,label:"Debug & Review",desc:"Telescope to catch N+1, fix with ->with(), query count assertions in tests"}],practiceTask:"Build social feed: posts with user/likes/comments/tags/reposts. Zero N+1 (use ->with()). Show: post + author + like count + comment count + whether current user liked — in ONE efficient query.",referenceNotes:`<?php\n// ELOQUENT PATTERNS\nclass Post extends Model {\n  use HasFactory, SoftDeletes;\n  protected $casts = [\n    'published_at' => 'datetime',\n    'status'       => PostStatus::class, // enum cast\n    'metadata'     => 'array',\n  ];\n  // Relations\n  public function author(): BelongsTo { return $this->belongsTo(User::class, 'user_id'); }\n  public function comments(): HasMany { return $this->hasMany(Comment::class)->latest(); }\n  public function tags(): BelongsToMany { return $this->belongsToMany(Tag::class)->withTimestamps(); }\n  // Scopes\n  public function scopePublished($q) { return $q->where('status', 'published'); }\n  public function scopeFilter($q, array $f) {\n    return $q\n      ->when($f['tag']  ?? null, fn($q,$t) => $q->whereHas('tags', fn($q) => $q->where('slug',$t)))\n      ->when($f['from'] ?? null, fn($q,$d) => $q->where('published_at','>=',$d));\n  }\n}\n// Efficient query (prevents N+1)\nPost::with(['author:id,name,avatar','tags:id,name'])\n  ->withCount(['likes','comments'])\n  ->published()->paginate(20);` },
      { id:"w11d3",day:73,title:"Migrations, Factories & Seeders",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=XLHdFRcBOb8",videoTitle:"Laravel Migrations & Seeders — Traversy Media",tasks:[{hour:1,label:"Theory",desc:"Blueprint methods, index strategies, foreign keys, factory states, afterCreating callbacks"},{hour:2,label:"Code Lab",desc:"All blog migrations with proper indexes, factories with realistic data, dev/prod seeders"},{hour:3,label:"Debug & Review",desc:"migrate:fresh --seed, verify constraints, EXPLAIN on queries, check index usage"}],practiceTask:"Create CMS migration suite: posts, pages, media, forms, submissions. Factories generating realistic content. Seed 10k posts with images, tags, 100 comments each. Database seeder with environments.",referenceNotes:`<?php\n// MIGRATION\nSchema::create('posts', function(Blueprint $table) {\n  $table->uuid('id')->primary();\n  $table->foreignUuid('user_id')->constrained()->cascadeOnDelete();\n  $table->string('title');\n  $table->text('content');\n  $table->string('slug')->unique();\n  $table->string('status')->default('draft');\n  $table->unsignedInteger('views')->default(0);\n  $table->timestamp('published_at')->nullable();\n  $table->timestamps(); $table->softDeletes();\n  $table->index(['status','published_at']); $table->fullText(['title','content']);\n});\n// FACTORY\nclass PostFactory extends Factory {\n  public function definition(): array {\n    return ['title'=>fake()->sentence(6), 'content'=>fake()->paragraphs(5,true), 'slug'=>fake()->unique()->slug(), 'status'=>'draft', 'user_id'=>User::factory()];\n  }\n  public function published(): static {\n    return $this->state(fn()=>['status'=>'published','published_at'=>now()]);\n  }\n  public function withTags(int $n=3): static {\n    return $this->afterCreating(fn(Post $p)=>$p->tags()->attach(Tag::factory($n)->create()));\n  }\n}` },
      { id:"w11d4",day:74,title:"Laravel Auth: Sanctum, Policies & Roles",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=MT-GJQIY3EU",videoTitle:"Laravel Sanctum & Policies — Laracasts",tasks:[{hour:1,label:"Theory",desc:"Sanctum SPA vs token auth, policies vs gates, Spatie Permission for roles/permissions"},{hour:2,label:"Code Lab",desc:"Full auth: Sanctum tokens, email verification, password reset, rate limiting, all policies"},{hour:3,label:"Debug & Review",desc:"Test all auth flows, verify token expiry, policy assertions in feature tests"}],practiceTask:"Build complete auth: register (email verify), login, logout, forgot/reset password, 2FA with TOTP, role-based access (admin/editor/viewer) using Spatie Permission. Feature tests for every flow.",referenceNotes:`<?php\n// SANCTUM AUTH\nclass AuthController extends Controller {\n  public function login(LoginRequest $request): JsonResponse {\n    if (!Auth::attempt($request->only('email','password')))\n      throw ValidationException::withMessages(['email' => 'Invalid credentials']);\n    $user = Auth::user();\n    $user->tokens()->delete(); // revoke old tokens\n    $token = $user->createToken('auth_token')->plainTextToken;\n    return response()->json(['user'=>new UserResource($user), 'token'=>$token]);\n  }\n  public function logout(Request $request): JsonResponse {\n    $request->user()->currentAccessToken()->delete();\n    return response()->json(['message'=>'Logged out']);\n  }\n}\n// POLICY\nclass PostPolicy {\n  public function update(User $user, Post $post): bool {\n    return $user->id === $post->user_id || $user->hasRole('admin');\n  }\n  public function delete(User $user, Post $post): bool {\n    return $user->id === $post->user_id || $user->hasRole('moderator');\n  }\n}` },
      { id:"w11d5",day:75,title:"Laravel Jobs, Events, Queues & Horizon",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=CxMSRuAI21Y",videoTitle:"Laravel Queues & Horizon — Laracasts",tasks:[{hour:1,label:"Theory",desc:"Queue drivers, job retries/backoff, unique jobs, rate limiting, batch jobs, events/listeners"},{hour:2,label:"Code Lab",desc:"Newsletter system: subscriber queues, rate-limited sending, Horizon dashboard, failed jobs"},{hour:3,label:"Debug & Review",desc:"Test retry behavior, Horizon monitoring, queue backlog simulation"}],practiceTask:"Build newsletter system: subscriber list, campaigns, queue-based email sending (1000/min), track opens/clicks via pixel/link, retry failed sends, Horizon dashboard. 100k subscribers in 2 hours.",referenceNotes:`<?php\n// LARAVEL JOBS\nclass SendCampaignEmail implements ShouldQueue {\n  use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;\n  public int $tries   = 3;\n  public int $timeout = 60;\n  public int $backoff = 30;\n  public function __construct(private readonly Subscriber $subscriber, private readonly Campaign $campaign) {}\n  public function handle(Mailer $mailer): void {\n    $mailer->to($this->subscriber->email)->send(new CampaignMailable($this->campaign));\n    $this->campaign->trackSent($this->subscriber->id);\n  }\n  public function failed(\\Throwable $e): void {\n    Log::error('Campaign email failed', ['subscriber'=>$this->subscriber->id, 'error'=>$e->getMessage()]);\n  }\n}\n// Dispatch in batch\nBus::batch(\n  $subscribers->map(fn($s) => new SendCampaignEmail($s, $campaign))\n)->then(fn(Batch $b) => $campaign->markSent())->onQueue('emails')->dispatch();` },
      { id:"w11d6",day:76,title:"Laravel API Resources, Caching & Optimization",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=4G5SHiLLN3s",videoTitle:"Laravel Performance — Laracasts",tasks:[{hour:1,label:"Theory",desc:"API Resources (whenLoaded, whenCounted), cache tags, response caching, Laravel Octane"},{hour:2,label:"Code Lab",desc:"Add Resources to all models, Redis cache with tags, cache invalidation on mutations"},{hour:3,label:"Debug & Review",desc:"Benchmark before/after, Telescope cache monitoring, verify tag invalidation"}],practiceTask:"Optimize slow Laravel blog API from 500ms to < 20ms: API Resources (select only needed), Redis cache with tags, invalidate on write, config caching. Prove with k6 before/after benchmark.",referenceNotes:`<?php\n// API RESOURCE\nclass PostResource extends JsonResource {\n  public function toArray(Request $request): array {\n    return [\n      'id'          => $this->id,\n      'title'       => $this->title,\n      'excerpt'     => Str::limit(strip_tags($this->content), 200),\n      'author'      => new UserResource($this->whenLoaded('author')),\n      'tags'        => TagResource::collection($this->whenLoaded('tags')),\n      'likesCount'  => $this->whenCounted('likes'),\n      'commentsCount'=>$this->whenCounted('comments'),\n      'isLiked'     => $this->when($request->user(), fn() => $this->likes->contains('user_id', $request->user()->id), false),\n      'publishedAt' => $this->published_at?->toISOString(),\n    ];\n  }\n}\n// Cache with tags\n$posts = Cache::tags(['posts'])->remember('posts:page:'.$page, 300, fn() =>\n  Post::with(['author:id,name','tags'])->withCount(['likes','comments'])->published()->paginate(20)\n);\n// Invalidate\nCache::tags(['posts'])->flush();` },
      { id:"w11d7",day:77,title:"Week 11 Project: Laravel Media Platform",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=ImtZ5yENzgE",videoTitle:"Laravel Full Application — Traversy Media",tasks:[{hour:1,label:"Architecture",desc:"Domain-driven folder structure, service layer, Docker Compose, Horizon + scheduler"},{hour:2,label:"Build Features",desc:"Video/image platform: channels, playlists, subscriptions, notifications, search, recommendations"},{hour:3,label:"Deploy",desc:"Laravel Forge/Envoyer zero-downtime deploy, SSL, Horizon in production, queue monitoring"}],practiceTask:"Build complete YouTube-like Laravel platform: channels, videos, playlists, subscriptions, comments, likes, notifications, search. Docker + CI/CD (Envoyer zero-downtime). Production monitoring with Telescope.",referenceNotes:`# LARAVEL PROJECT STRUCTURE (DDD)\n# app/\n#   Domain/\n#     Video/      (VideoCreated event, VideoRepository interface)\n#     Channel/    (ChannelSubscribed, ChannelRepository)\n#   Application/\n#     Http/\n#       Controllers/ Requests/ Resources/ Middleware/\n#   Infrastructure/\n#     Repositories/  (Eloquent implementations)\n#     Services/      (MailService, S3Service, SearchService)\n#   Console/Commands/ (GenerateThumbnail, RefreshTrending)\n\n# docker-compose.yml\nservices:\n  app:     { build:., volumes:[.:/var/www] }\n  nginx:   { image:nginx, depends_on:[app] }\n  db:      { image:mysql:8, environment:{MYSQL_DATABASE:myapp} }\n  redis:   { image:redis:7-alpine }\n  queue:   { build:., command:php artisan queue:work }\n  horizon: { build:., command:php artisan horizon }` }
    ]
  },
  {
    week: 12, weekTitle: "Laravel Advanced: Redis, Broadcasting, Docker & Production",
    days: [
      { id:"w12d1",day:78,title:"Laravel + Redis: Advanced Caching & Queues",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=W7kDVgUkKGk",videoTitle:"Laravel Redis — Laracasts",tasks:[{hour:1,label:"Theory",desc:"Cache tags invalidation, Redis sorted sets for leaderboards, distributed locks, Lua scripts"},{hour:2,label:"Code Lab",desc:"Real-time trending posts: Redis ZSET, leaderboard refresh, broadcast updates"},{hour:3,label:"Debug & Review",desc:"Redis Commander monitoring, test lock race conditions, verify tag invalidation"}],practiceTask:"Build real-time trending posts with Redis: sorted set for view counts, leaderboard refresh every 30s, cache trending response, broadcast via Reverb/Echo. Handle 10k concurrent viewers.",referenceNotes:`<?php\n// REDIS ADVANCED PATTERNS\nuse Illuminate\\Support\\Facades\\Redis;\n// Leaderboard (sorted set)\nRedis::zadd('trending:today', [$post->views => $post->id]);\nRedis::zincrby('trending:today', 1, $post->id);\n$top = Redis::zrevrange('trending:today', 0, 9, 'WITHSCORES');\n// Distributed lock (prevent duplicate processing)\n$lock = Cache::lock('report:generate', 600);\nif ($lock->get()) {\n  try { dispatch(new GenerateReport()); }\n  finally { $lock->release(); }\n} else { return response()->json(['error'=>'Already generating'], 409); }\n// Cache pipeline (batch multiple ops)\nRedis::pipeline(function($pipe) use ($ids) {\n  foreach ($ids as $id) { $pipe->get('post:'.$id); }\n});\n// Pub/Sub\nRedis::subscribe(['post:views'], function($message) {\n  broadcast(new PostViewCountUpdated(json_decode($message)));\n});` },
      { id:"w12d2",day:79,title:"Laravel Broadcasting with Reverb & Echo",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=95h6B5ySMkE",videoTitle:"Laravel Reverb — Laracasts",tasks:[{hour:1,label:"Theory",desc:"Reverb WebSocket server, channels (public/private/presence), broadcasting auth, Echo frontend"},{hour:2,label:"Code Lab",desc:"Order status real-time tracking, admin presence channel, typing indicators"},{hour:3,label:"Debug & Review",desc:"Test private channel auth, events reach correct clients, presence channel join/leave"}],practiceTask:"Build real-time collaborative whiteboard: Reverb WebSocket, presence channel (who's online), broadcast drawing events, persist to DB, playback history. 50 concurrent users without lag.",referenceNotes:`<?php\n// LARAVEL BROADCASTING\nclass OrderStatusUpdated implements ShouldBroadcast {\n  use Dispatchable, InteractsWithSockets;\n  public function __construct(public readonly Order $order) {}\n  public function broadcastOn(): array {\n    return [\n      new PrivateChannel('orders.'.$this->order->id),\n      new PresenceChannel('admin.orders'),\n    ];\n  }\n  public function broadcastWith(): array {\n    return ['orderId'=>$this->order->id, 'status'=>$this->order->status];\n  }\n  public function broadcastWhen(): bool { return $this->order->wasChanged('status'); }\n}\n// Channel authorization\nBroadcast::channel('orders.{orderId}', function(User $user, int $orderId) {\n  return $user->orders()->where('id',$orderId)->exists();\n});\n// Frontend Echo\n// Echo.private('orders.'+orderId).listen('OrderStatusUpdated', e => updateUI(e));` },
      { id:"w12d3",day:80,title:"Laravel Horizon, Telescope & Octane",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=UzedRoVQAYs",videoTitle:"Horizon & Telescope — Laracasts",tasks:[{hour:1,label:"Theory",desc:"Horizon supervisor config, auto-scaling, Telescope watchers, Octane with Swoole, memory leaks"},{hour:2,label:"Code Lab",desc:"Configure Horizon with supervisor groups, add Telescope in staging, set up Octane"},{hour:3,label:"Debug & Review",desc:"Monitor Horizon dashboard, debug with Telescope, benchmark Octane vs FPM"}],practiceTask:"Set up full Laravel observability stack: Horizon with auto-scaling workers, Telescope in staging for debugging, Octane with Swoole for 10x performance. k6 benchmark: FPM vs Octane comparison.",referenceNotes:`<?php\n// HORIZON CONFIG (config/horizon.php)\n'environments' => [\n  'production' => [\n    'supervisor-default' => [\n      'connection'   => 'redis',\n      'queue'        => ['critical', 'default', 'low'],\n      'balance'      => 'auto',\n      'processes'    => 10,\n      'maxProcesses' => 25,\n      'tries'        => 3,\n      'timeout'      => 300,\n    ],\n  ],\n];\n// TELESCOPE (staging only)\nclass TelescopeServiceProvider extends ServiceProvider {\n  public function register(): void {\n    Telescope::night(); // dark theme\n    Telescope::filter(fn(IncomingEntry $e) => $e->isReportableException() || $e->isFailedJob() || $e->isSlowQuery());\n  }\n}\n// OCTANE (php artisan octane:start --server=swoole)\n// Caveats: no static properties state between requests\n// Use: once() helper for per-request singletons` },
      { id:"w12d4",day:81,title:"Laravel Testing: Feature, Browser & Performance",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=BrEh5rLfLT4",videoTitle:"Laravel Testing Masterclass — Laracasts",tasks:[{hour:1,label:"Theory",desc:"Feature vs unit tests, RefreshDatabase vs DatabaseTransactions, actingAs, Dusk browser tests"},{hour:2,label:"Code Lab",desc:"Feature tests for all API endpoints, browser tests for auth flow, performance tests with k6"},{hour:3,label:"Debug & Review",desc:"Parallel tests, coverage at 85%+, review slowest tests, add factories for missing scenarios"}],practiceTask:"Complete test suite: feature tests for all API endpoints (90%+ coverage), browser tests for critical user flows (Dusk), performance test proving < 100ms p95. All run in CI in < 5 minutes.",referenceNotes:`<?php\n// LARAVEL FEATURE TEST\nclass PostApiTest extends TestCase {\n  use RefreshDatabase;\n  public function test_authenticated_user_can_create_post(): void {\n    $user = User::factory()->create();\n    $response = $this->actingAs($user, 'sanctum')\n      ->postJson('/api/v1/posts', ['title'=>'Test Post','content'=>str_repeat('a',100),'status'=>'draft']);\n    $response->assertStatus(201)->assertJsonStructure(['id','title','author'=>['id','name']]);\n    $this->assertDatabaseHas('posts', ['title'=>'Test Post','user_id'=>$user->id]);\n  }\n  public function test_user_cannot_update_others_post(): void {\n    $post = Post::factory()->create();\n    $other = User::factory()->create();\n    $this->actingAs($other,'sanctum')->patchJson('/api/v1/posts/'.$post->id, ['title'=>'Hacked'])\n      ->assertStatus(403);\n  }\n}\n// Parallel testing (faster CI)\n// php artisan test --parallel` },
      { id:"w12d5",day:82,title:"Docker, Docker Compose & Laravel Sail",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=p28piENd3Wk",videoTitle:"Docker for Laravel — TechWorld with Nana",tasks:[{hour:1,label:"Theory",desc:"Multi-stage Docker builds, Laravel Sail, Supervisor for queue workers, Nginx + PHP-FPM"},{hour:2,label:"Code Lab",desc:"Containerize Laravel app: multi-stage build, docker-compose with nginx+db+redis+horizon"},{hour:3,label:"Debug & Review",desc:"Optimize image size, verify healthchecks, push to GHCR, test on VPS"}],practiceTask:"Containerize full Laravel platform: multi-stage Dockerfile (350MB → < 100MB), docker-compose with nginx+php-fpm+mysql+redis+horizon+scheduler. Healthchecks. Push to GHCR. Deploy on DigitalOcean.",referenceNotes:`# MULTI-STAGE DOCKERFILE\nFROM composer:2 AS deps\nWORKDIR /app\nCOPY composer.* ./\nRUN composer install --no-dev --no-scripts --prefer-dist\n\nFROM php:8.3-fpm-alpine AS runtime\nRUN apk add --no-cache libpng-dev libzip-dev && docker-php-ext-install pdo_mysql gd zip pcntl\nWORKDIR /var/www\nCOPY --from=deps /app/vendor ./vendor\nCOPY . .\nRUN chown -R www-data:www-data storage bootstrap/cache\nUSER www-data\n# docker-compose.yml\nservices:\n  app: { build:., volumes:[.:/var/www] }\n  nginx: { image:nginx:alpine, volumes:[./docker/nginx.conf:/etc/nginx/conf.d/default.conf], depends_on:[app] }\n  db: { image:mysql:8, volumes:[db_data:/var/lib/mysql], environment:{MYSQL_DATABASE:myapp} }\n  redis: { image:redis:7-alpine }\n  horizon: { build:., command:php artisan horizon, depends_on:[redis] }` },
      { id:"w12d6",day:83,title:"CI/CD, Zero-Downtime Deploy & Production",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=J5TcJfJXMuY",videoTitle:"Laravel Production Deploy — Laracasts",tasks:[{hour:1,label:"Theory",desc:"Zero-downtime deploy (Envoyer/Deployer), blue-green deploys, database migration safety, rollback"},  {hour:2,label:"Code Lab",desc:"GitHub Actions: lint → test → coverage → Docker build → deploy to staging → promote to prod"},{hour:3,label:"Debug & Review",desc:"Simulate failed deploy, verify rollback, test zero-downtime under load"}],practiceTask:"Set up zero-downtime CI/CD for Laravel: GitHub Actions (test → build → deploy), Deployer for zero-downtime, separate staging env, auto-rollback on health check failure. < 5 min deploy time.",referenceNotes:`# GITHUB ACTIONS LARAVEL CI/CD\nname: Laravel CI/CD\non:\n  push: { branches: [main, staging] }\njobs:\n  test:\n    runs-on: ubuntu-latest\n    services:\n      mysql: { image:mysql:8, env:{MYSQL_DATABASE:test,MYSQL_ROOT_PASSWORD:test} }\n      redis: { image:redis:7 }\n    steps:\n      - uses: actions/checkout@v4\n      - uses: shivammathur/setup-php@v2\n        with: { php-version: '8.3', extensions: 'pdo_mysql,redis,gd', coverage: xdebug }\n      - run: composer install --prefer-dist\n      - run: php artisan key:generate\n      - run: php artisan migrate\n      - run: vendor/bin/phpunit --coverage-clover=coverage.xml\n      - uses: codecov/codecov-action@v3\n  deploy:\n    needs: test\n    if: github.ref == 'refs/heads/main'\n    steps:\n      - run: php vendor/bin/dep deploy production --tag=\${{ github.sha }}` },
      { id:"w12d7",day:84,title:"Week 12 Capstone: Full-Stack Production App",techStack:"php",completed:false,videoUrl:"https://www.youtube.com/watch?v=4mBO2ATkV3M",videoTitle:"Full-Stack Laravel + React — Traversy Media",tasks:[{hour:1,label:"Architecture",desc:"Design a full-stack app: React frontend (Vite+TS+Zustand+React Query) + Laravel API + PostgreSQL + Redis"},{hour:2,label:"Build & Connect",desc:"Connect React frontend to Laravel API: auth (Sanctum), CRUD, real-time (Reverb+Echo), file upload"},{hour:3,label:"Deploy Full Stack",desc:"Docker Compose everything: React(Nginx) + Laravel(FPM+Nginx) + PostgreSQL + Redis. SSL. CI/CD."}],practiceTask:"Build and deploy a complete full-stack SaaS app: React+TS frontend + Laravel API + PostgreSQL + Redis. Real-time features (Reverb), file uploads (S3), auth (Sanctum), CI/CD, SSL, monitoring. LIVE in production.",referenceNotes:`# FULL-STACK ARCHITECTURE\n# Frontend: React + TypeScript + Vite\n#   → Zustand (client state)\n#   → React Query (server state)\n#   → React Router v6\n#   → Tailwind CSS\n# Backend: Laravel 11 + PHP 8.3\n#   → Sanctum (API auth)\n#   → Eloquent ORM + PostgreSQL\n#   → Redis (cache + queues)\n#   → Horizon (queue monitoring)\n#   → Reverb (WebSockets)\n#   → S3 (file storage)\n# Infrastructure:\n#   → Docker Compose (local)\n#   → GitHub Actions (CI/CD)\n#   → Nginx (reverse proxy + SSL)\n#   → Sentry (error tracking)\n#   → Grafana (metrics)\n\n# Production checklist\n# ✅ All 12 weeks completed\n# ✅ 252 hours of focused practice\n# ✅ Frontend, Node.js, SQL, PHP/Laravel\n# ✅ Full-stack project in production\n# ✅ Ready for senior developer interviews 🎉` }
    ]
  }
];

// ─── TECH STACK CONFIG ──────────────────────────────────────────────────────
const STACKS = {
  frontend: { label:"Frontend",  color:"bg-blue-500",   text:"text-blue-400",  border:"border-blue-500/30",  bg:"bg-blue-500/10",  icon:Monitor },
  node:     { label:"Node.js",   color:"bg-green-500",  text:"text-green-400", border:"border-green-500/30", bg:"bg-green-500/10", icon:Server },
  sql:      { label:"SQL/DB",    color:"bg-orange-500", text:"text-orange-400",border:"border-orange-500/30",bg:"bg-orange-500/10",icon:Database },
  php:      { label:"PHP/Laravel",color:"bg-purple-500",text:"text-purple-400",border:"border-purple-500/30",bg:"bg-purple-500/10",icon:Package },
};

// ─── MAIN APP COMPONENT ─────────────────────────────────────────────────────
export default function FullStackTracker() {
  const [curriculum, setCurriculum] = useState(() => {
    try {
      const saved = localStorage.getItem("fst-progress-v2");
      if (!saved) return CURRICULUM;
      const completedIds = new Set(JSON.parse(saved));
      return CURRICULUM.map(week => ({
        ...week,
        days: week.days.map(day => ({ ...day, completed: completedIds.has(day.id) }))
      }));
    } catch { return CURRICULUM; }
  });

  const [selectedDay, setSelectedDay] = useState(curriculum[0].days[0]);
  const [expandedWeeks, setExpandedWeeks] = useState(new Set([1]));
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStack, setFilterStack] = useState("all");
  const [showNotes, setShowNotes] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    const completedIds = curriculum.flatMap(w => w.days.filter(d => d.completed).map(d => d.id));
    localStorage.setItem("fst-progress-v2", JSON.stringify(completedIds));
  }, [curriculum]);

  // Toggle completion
  const toggleDay = useCallback((dayId) => {
    setCurriculum(prev => prev.map(week => ({
      ...week,
      days: week.days.map(day =>
        day.id === dayId ? { ...day, completed: !day.completed } : day
      )
    })));
  }, []);

  // Toggle week expansion
  const toggleWeek = useCallback((weekNum) => {
    setExpandedWeeks(prev => {
      const next = new Set(prev);
      next.has(weekNum) ? next.delete(weekNum) : next.add(weekNum);
      return next;
    });
  }, []);

  // Stats computation
  const stats = useMemo(() => {
    const allDays = curriculum.flatMap(w => w.days);
    const completed = allDays.filter(d => d.completed).length;
    const total = allDays.length;
    const hoursCompleted = completed * 3;
    const hoursTotal = total * 3;

    const stackStats = Object.fromEntries(
      Object.keys(STACKS).map(stack => {
        const stackDays = allDays.filter(d => d.techStack === stack);
        const stackDone = stackDays.filter(d => d.completed).length;
        return [stack, { done: stackDone, total: stackDays.length, pct: stackDays.length ? Math.round(stackDone / stackDays.length * 100) : 0 }];
      })
    );

    // Streak calculation
    let streak = 0;
    const sortedCompleted = allDays.filter(d => d.completed);
    if (sortedCompleted.length > 0) {
      streak = 1;
      for (let i = sortedCompleted.length - 1; i > 0; i--) {
        if (sortedCompleted[i-1].completed) streak++;
        else break;
      }
    }

    return { completed, total, hoursCompleted, hoursTotal, stackStats, streak, pct: Math.round(completed / total * 100) };
  }, [curriculum]);

  // Filtered weeks for sidebar
  const filteredCurriculum = useMemo(() => {
    if (!searchTerm && filterStack === "all") return curriculum;
    return curriculum.map(week => ({
      ...week,
      days: week.days.filter(day => {
        const matchStack = filterStack === "all" || day.techStack === filterStack;
        const matchSearch = !searchTerm || day.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchStack && matchSearch;
      })
    })).filter(week => week.days.length > 0);
  }, [curriculum, searchTerm, filterStack]);

  const stackConfig = STACKS[selectedDay.techStack];
  const StackIcon = stackConfig.icon;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* ─── TOP HEADER ─── */}
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={() => setSidebarOpen(s => !s)} className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors">
            {sidebarOpen ? <X size={18}/> : <Menu size={18}/>}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Code2 size={14} className="text-white"/>
            </div>
            <div>
              <h1 className="text-sm font-semibold text-zinc-100 leading-tight">FullStack Dev Tracker</h1>
              <p className="text-xs text-zinc-500 leading-tight">12-Week · 252 Hours · 4 Technologies</p>
            </div>
          </div>

          {/* Top stats bar */}
          <div className="flex-1 mx-4 hidden md:block">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-zinc-400">{stats.pct}% Complete</span>
              <span className="text-xs text-zinc-600">·</span>
              <span className="text-xs text-zinc-400">{stats.hoursCompleted} / {stats.hoursTotal} hrs</span>
              <span className="text-xs text-zinc-600">·</span>
              <div className="flex items-center gap-1">
                <Flame size={11} className="text-orange-400"/>
                <span className="text-xs text-orange-400">{stats.streak} day streak</span>
              </div>
            </div>
            <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 rounded-full transition-all duration-700" style={{ width: stats.pct + "%" }}/>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <div className="flex items-center gap-1.5 bg-zinc-800 rounded-lg px-2.5 py-1.5">
              <Trophy size={13} className="text-yellow-400"/>
              <span className="text-xs font-medium text-zinc-300">{stats.completed}/{stats.total} Days</span>
            </div>
          </div>
        </div>

        {/* Stack progress pills */}
        <div className="px-4 pb-3 flex gap-2 flex-wrap">
          {Object.entries(STACKS).map(([key, cfg]) => {
            const s = stats.stackStats[key];
            return (
              <div key={key} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border ${cfg.border} ${cfg.bg}`}>
                <cfg.icon size={10} className={cfg.text}/>
                <span className={cfg.text}>{cfg.label}</span>
                <span className="text-zinc-500">{s.pct}%</span>
              </div>
            );
          })}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* ─── SIDEBAR ─── */}
        {sidebarOpen && (
          <aside className="w-72 border-r border-zinc-800 bg-zinc-900 flex flex-col overflow-hidden flex-shrink-0">
            {/* Search + Filter */}
            <div className="p-3 border-b border-zinc-800 space-y-2">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500"/>
                <input
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Search topics..."
                  className="w-full bg-zinc-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-zinc-300 placeholder-zinc-600 border border-zinc-700 focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div className="flex gap-1 flex-wrap">
                {[["all", "All"], ...Object.entries(STACKS).map(([k,v]) => [k, v.label.split("/")[0]])].map(([key, label]) => (
                  <button key={key} onClick={() => setFilterStack(key)}
                    className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${filterStack === key ? "bg-zinc-700 border-zinc-500 text-zinc-100" : "border-zinc-700 text-zinc-500 hover:text-zinc-300"}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Week/Day list */}
            <div className="overflow-y-auto flex-1">
              {filteredCurriculum.map(week => {
                const weekDone = week.days.filter(d => d.completed).length;
                const isExpanded = expandedWeeks.has(week.week);
                return (
                  <div key={week.week}>
                    <button onClick={() => toggleWeek(week.week)}
                      className="w-full flex items-center gap-2 px-3 py-2.5 hover:bg-zinc-800/50 transition-colors border-b border-zinc-800/50">
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2">
                          {isExpanded ? <ChevronDown size={12} className="text-zinc-500"/> : <ChevronRight size={12} className="text-zinc-500"/>}
                          <span className="text-xs font-semibold text-zinc-300">Week {week.week}</span>
                          <span className="text-xs text-zinc-600 ml-auto">{weekDone}/{week.days.length}</span>
                        </div>
                        <p className="text-[10px] text-zinc-600 pl-4 mt-0.5 leading-tight">{week.weekTitle.split(":")[1]?.trim() || week.weekTitle}</p>
                      </div>
                    </button>

                    {isExpanded && week.days.map(day => {
                      const cfg = STACKS[day.techStack];
                      const isSelected = selectedDay.id === day.id;
                      return (
                        <div key={day.id} className={`flex items-center gap-2 px-3 py-2 cursor-pointer transition-all border-l-2 ${isSelected ? "bg-zinc-800 border-blue-500" : "border-transparent hover:bg-zinc-800/40 hover:border-zinc-700"}`}
                          onClick={() => { setSelectedDay(day); setShowNotes(false); }}>
                          <button onClick={e => { e.stopPropagation(); toggleDay(day.id); }}
                            className="flex-shrink-0 transition-transform hover:scale-110">
                            {day.completed
                              ? <CheckCircle2 size={15} className="text-emerald-400"/>
                              : <Circle size={15} className="text-zinc-600"/>}
                          </button>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] text-zinc-600 flex-shrink-0">D{day.day}</span>
                              <span className={`text-[10px] px-1 rounded ${cfg.bg} ${cfg.text} flex-shrink-0`}>{cfg.label.split("/")[0]}</span>
                            </div>
                            <p className={`text-xs mt-0.5 leading-tight truncate ${isSelected ? "text-zinc-100" : day.completed ? "text-zinc-500 line-through" : "text-zinc-400"}`}>
                              {day.title}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* ─── MAIN WORKSPACE ─── */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6 space-y-6">

            {/* Day Header */}
            <div className={`rounded-xl border ${stackConfig.border} ${stackConfig.bg} p-5`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-xs text-zinc-500">Day {selectedDay.day} · Week {Math.ceil(selectedDay.day / 7)}</span>
                    <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${stackConfig.bg} ${stackConfig.text} border ${stackConfig.border}`}>
                      <StackIcon size={10}/>
                      {stackConfig.label}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-zinc-500">
                      <Clock size={10}/>
                      3 Hours
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-zinc-100">{selectedDay.title}</h2>
                </div>
                <button onClick={() => toggleDay(selectedDay.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all flex-shrink-0 ${selectedDay.completed ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30" : "bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700"}`}>
                  {selectedDay.completed ? <><CheckCircle2 size={14}/> Done</> : <><Circle size={14}/> Mark Done</>}
                </button>
              </div>
            </div>

            {/* 3-Hour Timeline */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={15} className="text-zinc-400"/>
                <h3 className="text-sm font-semibold text-zinc-300">3-Hour Study Block</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {selectedDay.tasks.map((task, i) => (
                  <div key={i} className={`rounded-lg border p-4 ${i === 0 ? "border-blue-500/20 bg-blue-500/5" : i === 1 ? "border-emerald-500/20 bg-emerald-500/5" : "border-orange-500/20 bg-orange-500/5"}`}>
                    <div className={`text-xs font-semibold mb-1 ${i === 0 ? "text-blue-400" : i === 1 ? "text-emerald-400" : "text-orange-400"}`}>
                      Hour {task.hour} · {task.label}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{task.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Practice Task */}
            <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target size={15} className="text-yellow-400"/>
                <h3 className="text-sm font-semibold text-yellow-400">Today's Practice Challenge</h3>
                <span className="text-xs text-yellow-600 ml-auto">Build · Test · Ship</span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{selectedDay.practiceTask}</p>
            </div>

            {/* Video Resource */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Video size={15} className="text-zinc-400"/>
                <h3 className="text-sm font-semibold text-zinc-300">Reference Video Lecture</h3>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-800 border border-zinc-700">
                <div className="w-12 h-12 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                  <Play size={20} className="text-red-400 ml-0.5"/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-200 leading-tight">{selectedDay.videoTitle}</p>
                  <p className="text-xs text-zinc-500 mt-1">Free educational resource · External link</p>
                </div>
                <a href={selectedDay.videoUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg text-xs font-medium transition-colors flex-shrink-0">
                  <Play size={11}/>
                  Watch
                  <ExternalLink size={10}/>
                </a>
              </div>
            </div>

            {/* Code Reference Notes */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
              <button className="w-full flex items-center justify-between px-5 py-4 hover:bg-zinc-800/50 transition-colors"
                onClick={() => setShowNotes(s => !s)}>
                <div className="flex items-center gap-2">
                  <Terminal size={15} className="text-zinc-400"/>
                  <h3 className="text-sm font-semibold text-zinc-300">Code Cheat Sheet & Reference Notes</h3>
                  <span className="text-xs text-zinc-600 hidden sm:inline">Click to {showNotes ? "collapse" : "expand"}</span>
                </div>
                {showNotes ? <ChevronUp size={15} className="text-zinc-500"/> : <ChevronDown size={15} className="text-zinc-500"/>}
              </button>

              {showNotes && (
                <div className="border-t border-zinc-800">
                  <div className="flex items-center gap-2 px-5 py-2 bg-zinc-800/50 border-b border-zinc-800">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/70"/>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"/>
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70"/>
                    </div>
                    <span className="text-xs text-zinc-600">{selectedDay.techStack === "frontend" ? "JavaScript" : selectedDay.techStack === "node" ? "JavaScript (Node.js)" : selectedDay.techStack === "sql" ? "SQL" : "PHP"}</span>
                  </div>
                  <pre className="p-5 text-xs text-zinc-300 font-mono overflow-x-auto leading-relaxed bg-zinc-950"
                    style={{ fontSize: "11px", lineHeight: "1.7" }}>
                    <code>{selectedDay.referenceNotes}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* Additional Resources */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={15} className="text-zinc-400"/>
                <h3 className="text-sm font-semibold text-zinc-300">Curated Learning Resources</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name:"freeCodeCamp", desc:"Free full courses", url:"https://freecodecamp.org", color:"text-emerald-400" },
                  { name:"javascript.info", desc:"Best JS reference", url:"https://javascript.info", color:"text-yellow-400" },
                  { name:"MDN Web Docs", desc:"Web platform docs", url:"https://developer.mozilla.org", color:"text-blue-400" },
                  { name:"The Odin Project", desc:"Full curriculum", url:"https://theodinproject.com", color:"text-red-400" },
                  { name:"Laracasts", desc:"PHP/Laravel screencasts", url:"https://laracasts.com", color:"text-purple-400" },
                  { name:"Striver (takeUforward)", desc:"DSA + CS fundamentals", url:"https://takeuforward.org", color:"text-orange-400" },
                ].map(r => (
                  <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800 border border-zinc-700 hover:border-zinc-500 transition-colors group">
                    <Globe size={14} className={r.color}/>
                    <div>
                      <p className={`text-xs font-medium ${r.color}`}>{r.name}</p>
                      <p className="text-xs text-zinc-600">{r.desc}</p>
                    </div>
                    <ExternalLink size={11} className="text-zinc-600 group-hover:text-zinc-400 ml-auto transition-colors"/>
                  </a>
                ))}
              </div>
            </div>

            {/* Week Overview Stats */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 size={15} className="text-zinc-400"/>
                <h3 className="text-sm font-semibold text-zinc-300">Your Progress Overview</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(stats.stackStats).map(([key, s]) => {
                  const cfg = STACKS[key];
                  return (
                    <div key={key} className={`rounded-lg border ${cfg.border} ${cfg.bg} p-3`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <cfg.icon size={12} className={cfg.text}/>
                        <span className={`text-xs font-medium ${cfg.text}`}>{cfg.label}</span>
                      </div>
                      <div className="text-lg font-bold text-zinc-100">{s.pct}%</div>
                      <div className="text-[10px] text-zinc-500 mb-2">{s.done}/{s.total} days</div>
                      <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${cfg.color} transition-all duration-500`} style={{ width: s.pct + "%" }}/>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label:"Hours Done", value:stats.hoursCompleted, icon:Clock, color:"text-blue-400" },
                  { label:"Days Streak", value:stats.streak, icon:Flame, color:"text-orange-400" },
                  { label:"Completion", value:stats.pct + "%", icon:Award, color:"text-emerald-400" },
                ].map(s => (
                  <div key={s.label} className="bg-zinc-800 rounded-lg p-3 text-center">
                    <s.icon size={16} className={s.color + " mx-auto mb-1"}/>
                    <div className="text-lg font-bold text-zinc-100">{s.value}</div>
                    <div className="text-xs text-zinc-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
