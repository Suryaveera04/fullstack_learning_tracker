# FullStack Dev Tracker 🚀

A **12-week, 252-hour structured fullstack learning tracker** built with React. Track your daily progress across Frontend, Node.js, SQL/PostgreSQL, and PHP/Laravel — with built-in cheat sheets, practice challenges, and curated video resources for every single day.

---

## 📸 Overview

The app provides a complete learning dashboard with:

- ✅ **84 days** of structured curriculum (12 weeks × 7 days)
- ⏱️ **252 hours** of focused study (3 hours/day)
- 🧱 **4 technology tracks** — Frontend, Node.js, SQL/DB, PHP/Laravel
- 📊 Real-time progress tracking with streak counter
- 💾 Progress persisted to `localStorage` (survives page refresh)
- 📋 Per-day code cheat sheets, practice challenges, and video links
- 🔍 Search and filter days by topic or tech stack

---

## 🗂️ Project Structure

```
fullstack learning tracker/
├── src/
│   ├── main.jsx          # React entry point
│   └── index.css         # Tailwind CSS imports
├── tracker.jsx           # Main app component + full curriculum data
├── index.html            # HTML shell
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
├── package.json          # Dependencies and scripts
└── package-lock.json     # Lockfile
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [React 18](https://react.dev) | UI framework |
| [Vite 6](https://vitejs.dev) | Build tool & dev server |
| [Tailwind CSS 3](https://tailwindcss.com) | Utility-first styling |
| [Lucide React](https://lucide.dev) | Icon library |
| `localStorage` | Progress persistence (no backend needed) |

---

## 📦 Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- npm v9 or higher

Check your versions:

```bash
node --version
npm --version
```

---

## 🚀 Getting Started

### 1. Clone or download the project

```bash
cd "fullstack learning tracker"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The app will open at **http://localhost:5173**

### 4. Build for production

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

---

## 📚 Curriculum Breakdown

### Week 1 — Frontend Foundations: HTML5, CSS & DOM
| Day | Topic |
|-----|-------|
| 1 | HTML5 Semantic Architecture & Accessibility |
| 2 | CSS Grid & Flexbox Layout Mastery |
| 3 | CSS Custom Properties, Animations & Transitions |
| 4 | JavaScript ES6+ Core Patterns |
| 5 | Async JS: Promises, Async/Await & AbortController |
| 6 | DOM APIs: Events, Observers & Performance |
| 7 | **Project:** Responsive Portfolio Site |

### Week 2 — Advanced JavaScript, TypeScript & Performance
| Day | Topic |
|-----|-------|
| 8 | Closures, Scope & Functional Patterns |
| 9 | Prototypes, Classes & Design Patterns |
| 10 | TypeScript: Types, Generics & Utility Types |
| 11 | Browser APIs: Storage, Workers & Performance |
| 12 | Module Bundlers: Vite, Webpack & Tree Shaking |
| 13 | Testing: Jest, Vitest & Testing Library |
| 14 | **Project:** TypeScript Utility Library |

### Week 3 — React: Hooks, State Management & Performance
| Day | Topic |
|-----|-------|
| 15 | React Hooks Deep Dive: useState, useEffect, useRef |
| 16 | Advanced Hooks: useReducer, Context & useSyncExternalStore |
| 17 | React Performance: Memo, Transitions & Virtualization |
| 18 | React Router v6 & Data Loading Patterns |
| 19 | Zustand & React Query: Client + Server State |
| 20 | React Forms: React Hook Form & Zod Validation |
| 21 | **Project:** Full React Dashboard |

### Week 4 — Node.js: Event Loop, Express & REST APIs
| Day | Topic |
|-----|-------|
| 22 | Node.js Architecture, Streams & Worker Threads |
| 23 | Express.js: Routing, Middleware & Error Handling |
| 24 | JWT Authentication & Role-Based Authorization |
| 25 | REST API Design, OpenAPI & Versioning |
| 26 | Node.js + PostgreSQL: Raw SQL & Query Patterns |
| 27 | Testing Node.js: Jest + Supertest + MSW |
| 28 | **Project:** Production REST API |

### Week 5 — Node.js Advanced: Security, Redis & Microservices
| Day | Topic |
|-----|-------|
| 29 | Node.js Security: Helmet, Rate Limiting & Input Validation |
| 30 | Redis: Caching, Sessions & Pub/Sub |
| 31 | WebSockets & Real-Time with Socket.io |
| 32 | File Uploads: Multer + AWS S3 |
| 33 | Node.js Clean Architecture & SOLID Principles |
| 34 | CI/CD, Docker & Production Deployment |
| 35 | **Project:** Microservices Platform |

### Week 6 — Node.js: GraphQL, Message Queues & Production
| Day | Topic |
|-----|-------|
| 36 | GraphQL API with Apollo Server |
| 37 | BullMQ: Job Queues & Background Processing |
| 38 | Node.js Performance: Profiling & APM |
| 39 | Nginx & Load Balancing |
| 40 | Node.js Logging, Error Tracking & Alerting |
| 41 | Advanced PostgreSQL Integration & Prisma ORM |
| 42 | **Project:** Production API Platform |

### Week 7 — SQL & PostgreSQL: Foundations to Advanced
| Day | Topic |
|-----|-------|
| 43 | SQL Data Modeling & Normalization |
| 44 | SELECT Mastery: JOINs, Aggregates & Window Functions |
| 45 | Indexes: B-Tree, Partial, Covering & GIN |
| 46 | Transactions, ACID & Isolation Levels |
| 47 | PostgreSQL Advanced: JSONB, Arrays & FTS |
| 48 | Database Patterns: Soft Deletes, Audit Logs & RLS |
| 49 | **Project:** High-Performance Database |

### Week 8 — SQL Advanced: Migrations, ORMs & Performance
| Day | Topic |
|-----|-------|
| 50 | N+1 Problem, Query Optimization & pg_stat_statements |
| 51 | Database Migrations: Zero-Downtime Patterns |
| 52 | Prisma ORM: Type-Safe Database Access |
| 53 | Connection Pooling, Read Replicas & Partitioning |
| 54 | Backup, Recovery & High Availability |
| 55 | Recursive CTEs, Stored Procedures & Triggers |
| 56 | **Project:** Analytics Platform |

### Week 9 — SQL Analytics, Time-Series & Advanced Queries
| Day | Topic |
|-----|-------|
| 57 | Advanced Window Functions & Analytics |
| 58 | Full-Text Search & Fuzzy Matching |
| 59 | TimescaleDB & Time-Series Data |
| 60 | ETL Pipelines & Data Warehousing |
| 61 | PostgreSQL Monitoring & Performance Tuning |
| 62 | Database Testing & Migration Strategies |
| 63 | **Project:** Complete Database Platform |

### Week 10 — PHP 8.x: Modern Syntax, OOP & REST APIs
| Day | Topic |
|-----|-------|
| 64 | PHP 8.x: Named Args, Enums, Match & Fibers |
| 65 | PHP OOP: Interfaces, Traits & Design Patterns |
| 66 | Composer, PSR Standards & PHP Ecosystem |
| 67 | PHP + MySQL/PostgreSQL: PDO & Query Builder |
| 68 | PHP REST APIs with Slim Framework |
| 69 | PHP Testing: PHPUnit & Pest |
| 70 | **Project:** PHP REST API with DDD |

### Week 11 — Laravel: MVC, Eloquent & Advanced Features
| Day | Topic |
|-----|-------|
| 71 | Laravel Setup, MVC & Routing |
| 72 | Eloquent ORM: Relations & Advanced Queries |
| 73 | Migrations, Factories & Seeders |
| 74 | Laravel Auth: Sanctum, Policies & Roles |
| 75 | Laravel Jobs, Events, Queues & Horizon |
| 76 | Laravel API Resources, Caching & Optimization |
| 77 | **Project:** Laravel Media Platform |

### Week 12 — Laravel Advanced: Redis, Broadcasting & Production
| Day | Topic |
|-----|-------|
| 78 | Laravel + Redis: Advanced Caching & Queues |
| 79 | Laravel Broadcasting with Reverb & Echo |
| 80 | Laravel Horizon, Telescope & Octane |
| 81 | Laravel Testing: Feature, Browser & Performance |
| 82 | Docker, Docker Compose & Laravel Sail |
| 83 | CI/CD, Zero-Downtime Deploy & Production |
| 84 | **Capstone:** Full-Stack Production App |

---

## ✨ Features

### Progress Tracking
- Mark any day as complete/incomplete with one click
- Progress is saved to `localStorage` automatically — no login required
- Streak counter tracks consecutive completed days

### Sidebar Navigation
- Collapsible week groups
- Search days by topic keyword
- Filter by tech stack (Frontend / Node.js / SQL / PHP)

### Per-Day Content
Each day includes:
- **3-Hour Study Block** — Theory → Code Lab → Debug & Review
- **Practice Challenge** — a real-world build task
- **Reference Video** — free YouTube/external resource
- **Code Cheat Sheet** — collapsible syntax reference notes

### Stats Dashboard
- Overall % completion
- Hours completed vs total (252 hrs)
- Per-stack progress bars (Frontend / Node.js / SQL / PHP)
- Day streak counter

---

## ⚠️ Security Notes (from code review)

> Two findings were detected during static analysis:

1. **Hardcoded credentials (Critical)** — Lines 1410–1412 contain what appears to be hardcoded credential values. These should be moved to environment variables (`.env`) and referenced via `import.meta.env.VITE_*`.

2. **S3 bucket reference (Medium)** — Line 1507 contains an S3 bucket name (`wal-archive`) in a code example. Ensure this bucket exists and is owned by you before referencing it publicly.

---

## 📄 License

This project is for personal educational use. All external video and resource links point to their respective owners (freeCodeCamp, Traversy Media, Laracasts, etc.).

---

## 🙌 Acknowledgements

Learning resources referenced in this curriculum:
- [freeCodeCamp](https://freecodecamp.org)
- [Traversy Media](https://www.youtube.com/@TraversyMedia)
- [Laracasts](https://laracasts.com)
- [Web Dev Simplified](https://www.youtube.com/@WebDevSimplified)
- [Fireship](https://www.youtube.com/@Fireship)
- [Hussein Nasser](https://www.youtube.com/@hnasr)
- [javascript.info](https://javascript.info)
- [The Odin Project](https://theodinproject.com)
