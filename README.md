<p align="center">
  <h1 align="center">🚀 Smart Leads Dashboard</h1>
  <p align="center">
    A full-stack, enterprise-grade Lead Management platform built for high-performance sales teams.
    <br />
    <strong>Clean Architecture · RBAC · Real-Time Leaderboard · Dark Mode</strong>
    <br />
    <br />
    <a href="https://smart-leads-dashboard-tan.vercel.app"><strong>View Live Demo »</strong></a>
    ·
    <a href="https://smart-leads-dashboard-4xyj.onrender.com/api"><strong>API Server »</strong></a>
    ·
    <a href="#api-documentation"><strong>API Docs »</strong></a>
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Docker-Deployed-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
</p>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Architecture](#architecture)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Authentication Flow](#authentication-flow)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Docker Deployment](#docker-deployment)
- [Environment Variables](#environment-variables)
- [Technology Decisions](#technology-decisions)
- [Security](#security)
- [Performance Optimizations](#performance-optimizations)
- [Testing](#testing)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Smart Leads Dashboard is a production-grade Lead Management application designed for small-to-medium sales teams. It provides a complete lead lifecycle — from capture through qualification — with role-based access controls, real-time performance tracking via an agent leaderboard, and enterprise-level data management features including server-side pagination, multi-dimensional filtering, and CSV data export.

Built with **Clean Architecture** principles, the codebase enforces strict separation of concerns across the backend (Routes → Controllers → Services → Models) and the frontend (Pages → Components → Hooks → API → Types).

---

## Live Demo

| Resource | URL |
|---|---|
| **Frontend Application** | [smart-leads-dashboard-tan.vercel.app](https://smart-leads-dashboard-tan.vercel.app) |
| **Backend API Server** | [smart-leads-dashboard-4xyj.onrender.com](https://smart-leads-dashboard-4xyj.onrender.com/api) |

### Demo Credentials

| Role | Email | Password | Permissions |
|---|---|---|---|
| **Admin** | `admin@test.com` | `Admin@123` | Full CRUD, Export, Delete, Create Leads |
| **Sales User** | `sales@test.com` | `Sales@123` | View Leads, Update Status Only |

> **Note:** The backend is deployed on Render's free tier. The first request after inactivity may take ~30 seconds to cold-start.

---

## Architecture

The system follows a **layered Clean Architecture** pattern with strict dependency inversion — outer layers depend on inner layers, never the reverse.

```mermaid
graph TD
    subgraph Client["🌐 Browser"]
        A["React 19 + TypeScript"]
    end

    subgraph Frontend["📦 Frontend Container (Nginx)"]
        B["React Router"] --> C["Pages"]
        C --> D["Components"]
        C --> E["Custom Hooks"]
        E --> F["React Query (TanStack v5)"]
        F --> G["Axios (Token Interceptor)"]
        H["AuthContext"] -.-> C
        I["Joi Validation"] -.-> D
    end

    subgraph Backend["📦 Backend Container (Node.js)"]
        J["Express Routes"]
        K["Auth Middleware (JWT)"]
        L["Role Middleware (RBAC)"]
        M["Validation Middleware (Joi)"]
        N["Controllers"]
        O["Services"]
        P["Mongoose Models"]
        Q["Error Middleware"]

        J --> K --> L --> M --> N
        N --> O --> P
        N -.-> Q
    end

    subgraph DB["☁️ Cloud"]
        R[("MongoDB Atlas")]
    end

    A -->|HTTPS| B
    G -->|"HTTP + Bearer Token"| J
    P --> R

    style Client fill:#f0f9ff,stroke:#3b82f6,stroke-width:2px
    style Frontend fill:#eef2ff,stroke:#6366f1,stroke-width:2px
    style Backend fill:#f0fdf4,stroke:#22c55e,stroke-width:2px
    style DB fill:#fffbeb,stroke:#f59e0b,stroke-width:2px
```

### Request Lifecycle

```
Client Request
  → Nginx (Static / Proxy)
    → Express Router
      → Auth Middleware (JWT Verify)
        → Role Middleware (RBAC Check)
          → Validation Middleware (Joi Schema)
            → Controller (HTTP Parsing)
              → Service (Business Logic)
                → Mongoose Model (DB Query)
                  → MongoDB Atlas
```

---

## Features

| Feature | Description | Roles |
|---|---|---|
| 🔐 **JWT Authentication** | Stateless session management with Bearer tokens | All |
| 🛡️ **Role-Based Access Control** | Route-level + field-level permission enforcement | Admin, Sales |
| 📊 **Interactive Leaderboard** | Real-time agent ranking by lead count | All |
| 📝 **Full CRUD Operations** | Create, Read, Update, Delete leads | Admin (full), Sales (status only) |
| 🔍 **Server-Side Search** | Debounced regex search across name & email fields | All |
| 🎛️ **Multi-Dimensional Filters** | Filter by Status, Source, and Sort Order simultaneously | All |
| 📄 **Server-Side Pagination** | Efficient pagination with MongoDB aggregation | All |
| 📥 **CSV Data Export** | Download filtered leads as CSV with one click | Admin |
| 🌙 **Dark Mode** | Persisted theme toggle (localStorage) | All |
| 🏗️ **Clean Architecture** | Strict layered separation of concerns | — |
| 🐳 **Docker Deployment** | Multi-stage builds with Nginx + Node.js containers | — |

---

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| **React 19** | UI library with hooks and functional components |
| **TypeScript** | Static typing with `strict: true` |
| **TailwindCSS v4** | Utility-first CSS framework |
| **TanStack React Query v5** | Server-state management, caching, and mutations |
| **React Router v7** | Client-side routing with route guards |
| **Axios** | HTTP client with request/response interceptors |
| **Joi** | Frontend form validation schemas |
| **Lucide React** | Icon library |
| **React Hot Toast** | Toast notification system |

### Backend

| Technology | Purpose |
|---|---|
| **Node.js 20** | JavaScript runtime |
| **Express.js 4** | Minimalist web framework |
| **MongoDB + Mongoose 8** | Document database + ODM with TypeScript interfaces |
| **JWT (jsonwebtoken)** | Stateless authentication tokens |
| **Bcrypt** | Password hashing (10 salt rounds) |
| **Joi** | Request payload validation |
| **json2csv** | CSV export utility |

### Infrastructure

| Technology | Purpose |
|---|---|
| **Docker + Compose** | Containerized deployment |
| **Nginx** | Static file server + reverse proxy |
| **Vercel** | Frontend hosting (CDN) |
| **Render** | Backend hosting (Node.js) |
| **MongoDB Atlas** | Cloud database (M0 Free Tier) |

---

## Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant React as React App
    participant Axios
    participant Express
    participant AuthMW as Auth Middleware
    participant AuthSvc as Auth Service
    participant DB as MongoDB

    User->>React: Enter credentials
    React->>React: Joi validation (client-side)
    React->>Axios: POST /api/auth/login
    Axios->>Express: { email, password }
    Express->>AuthSvc: login(email, password)
    AuthSvc->>DB: User.findOne({ email })
    DB-->>AuthSvc: User document
    AuthSvc->>AuthSvc: bcrypt.compare(password, hash)
    AuthSvc-->>Express: { user, token }
    Express-->>React: 200 { _id, name, role, token }
    React->>React: Store token in localStorage
    React->>React: Set AuthContext user state
    React->>User: Redirect to /dashboard

    Note over User,DB: Subsequent Requests
    User->>React: Navigate to /leads
    React->>Axios: GET /api/leads
    Axios->>Axios: Interceptor injects Bearer token
    Axios->>Express: Authorization: Bearer <token>
    Express->>AuthMW: jwt.verify(token)
    AuthMW->>DB: User.findById(decoded.id)
    AuthMW-->>Express: req.user = user
    Express-->>React: 200 { leads, pagination }
```

---

## API Documentation

### Base URL

```
https://smart-leads-dashboard-4xyj.onrender.com/api
```

### Authentication Endpoints

| Method | Endpoint | Access | Description | Status Codes |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new user | `201`, `400`, `409` |
| `POST` | `/api/auth/login` | Public | Authenticate & receive JWT | `200`, `400`, `401` |
| `GET` | `/api/auth/me` | Private | Get current user profile | `200`, `401` |

### Lead Endpoints

| Method | Endpoint | Access | Description | Status Codes |
|---|---|---|---|---|
| `GET` | `/api/leads` | All Roles | Get paginated leads with filters | `200`, `401` |
| `GET` | `/api/leads/:id` | All Roles | Get single lead details | `200`, `401`, `404` |
| `POST` | `/api/leads` | Admin Only | Create a new lead | `201`, `400`, `401`, `403` |
| `PUT` | `/api/leads/:id` | All Roles | Update lead (Sales: status only) | `200`, `400`, `401`, `404` |
| `DELETE` | `/api/leads/:id` | Admin Only | Delete a lead | `200`, `401`, `403`, `404` |
| `GET` | `/api/leads/export` | Admin Only | Export filtered leads as CSV | `200`, `401`, `403` |

### Query Parameters (GET `/api/leads`)

| Parameter | Type | Default | Description |
|---|---|---|---|
| `page` | number | `1` | Page number |
| `limit` | number | `10` | Results per page |
| `search` | string | — | Search by name or email (regex) |
| `status` | string | — | Filter: `New`, `Contacted`, `Qualified`, `Lost` |
| `source` | string | — | Filter: `Website`, `Instagram`, `Referral` |
| `sort` | string | `Latest` | Sort: `Latest` or `Oldest` |

### Response Format

**Success Response:**
```json
{
  "leads": [...],
  "pagination": {
    "total": 45,
    "page": 1,
    "pages": 5
  }
}
```

**Error Response:**
```json
{
  "message": "Not authorized, token failed"
}
```

---

## Project Structure

```
smart-leads-dashboard/
│
├── 📂 backend/                      # Node.js + Express API
│   ├── 📂 src/
│   │   ├── 📂 config/               # Database & environment configuration
│   │   │   ├── db.ts                # MongoDB connection manager
│   │   │   └── env.ts               # Centralized env variable access
│   │   ├── 📂 controllers/          # HTTP request handlers (Transport Layer)
│   │   │   ├── auth.controller.ts   # Register, Login, GetMe
│   │   │   └── lead.controller.ts   # CRUD + Export handlers
│   │   ├── 📂 interfaces/           # TypeScript interface definitions
│   │   │   ├── lead.interface.ts    # ILead interface
│   │   │   └── user.interface.ts    # IUser interface
│   │   ├── 📂 middleware/           # Express middleware pipeline
│   │   │   ├── auth.middleware.ts   # JWT verification + user hydration
│   │   │   ├── error.middleware.ts  # Centralized error formatter
│   │   │   ├── role.middleware.ts   # RBAC enforcement (restrictTo)
│   │   │   └── validate.middleware.ts # Joi schema validation runner
│   │   ├── 📂 models/              # Mongoose schemas (Data Layer)
│   │   │   ├── Lead.ts             # Lead document schema
│   │   │   └── User.ts             # User document schema
│   │   ├── 📂 routes/              # Express route definitions
│   │   │   ├── auth.routes.ts      # /api/auth/* routes
│   │   │   ├── lead.routes.ts      # /api/leads/* routes
│   │   │   └── index.ts            # Route aggregator
│   │   ├── 📂 seed/                # Database seeding
│   │   │   └── seedUsers.ts        # Pre-populate admin & sales users
│   │   ├── 📂 services/            # Business logic (Service Layer)
│   │   │   ├── auth.service.ts     # Auth business rules
│   │   │   └── lead.service.ts     # Lead CRUD + pagination + export
│   │   ├── 📂 types/               # TypeScript type augmentations
│   │   │   ├── api.types.ts        # API response types
│   │   │   └── express.d.ts        # Express Request augmentation
│   │   ├── 📂 utils/               # Shared utilities
│   │   │   ├── csvExport.ts        # CSV conversion helper
│   │   │   ├── generateToken.ts    # JWT token generator
│   │   │   └── pagination.ts       # Pagination calculator
│   │   ├── 📂 validators/          # Joi validation schemas
│   │   │   ├── auth.validator.ts   # Login/Register schemas
│   │   │   └── lead.validator.ts   # Lead create/update schemas
│   │   ├── app.ts                  # Express app configuration
│   │   └── server.ts               # Entry point + DB connection
│   ├── .env.example                # Environment template
│   ├── Dockerfile                  # Multi-stage Node.js build
│   ├── package.json
│   └── tsconfig.json
│
├── 📂 frontend/                     # React + TypeScript SPA
│   ├── 📂 src/
│   │   ├── 📂 api/                 # HTTP client layer
│   │   │   ├── authApi.ts          # Auth endpoint calls
│   │   │   └── leadsApi.ts         # Lead endpoint calls
│   │   ├── 📂 app/                 # App-level configuration
│   │   │   └── store.ts            # Query client setup
│   │   ├── 📂 components/          # React components by domain
│   │   │   ├── 📂 common/          # Button, Input, Modal, Loader, EmptyState
│   │   │   ├── 📂 layout/          # Navbar, Sidebar, Footer
│   │   │   └── 📂 leads/           # FilterBar, LeadForm, LeadsTable, Pagination
│   │   ├── 📂 context/             # React Context providers
│   │   │   └── AuthContext.tsx     # Global auth state
│   │   ├── 📂 hooks/               # Custom React hooks
│   │   │   ├── useAuth.ts         # Auth context consumer
│   │   │   ├── useDebounce.ts     # Input debouncing
│   │   │   └── useLeads.ts        # React Query lead operations
│   │   ├── 📂 pages/               # Route entry point views
│   │   │   ├── Dashboard.tsx      # Leaderboard + stats
│   │   │   ├── LeadDetails.tsx    # Single lead view
│   │   │   ├── Leads.tsx          # Lead management table
│   │   │   ├── Login.tsx          # Sign in form
│   │   │   └── Register.tsx       # Registration form
│   │   ├── 📂 routes/              # Router configuration
│   │   │   ├── AppRoutes.tsx      # Route definitions
│   │   │   └── ProtectedRoute.tsx # Auth guard wrapper
│   │   ├── 📂 services/            # Client-side services
│   │   │   ├── axios.ts           # Axios singleton + interceptors
│   │   │   └── tokenService.ts    # JWT localStorage manager
│   │   ├── 📂 types/               # TypeScript type definitions
│   │   ├── 📂 utils/               # Helper functions
│   │   ├── 📂 validations/         # Frontend Joi schemas
│   │   └── main.tsx               # React entry point
│   ├── .env.example
│   ├── Dockerfile                  # Multi-stage Nginx build
│   ├── package.json
│   ├── tailwind.config.ts
│   └── vite.config.ts
│
├── 📂 docs/
│   └── api-docs.md                 # Extended API documentation
│
├── docker-compose.yml              # Full-stack orchestration
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 20.x
- **npm** ≥ 9.x
- **MongoDB** (local instance or Atlas URI)

### Installation

```bash
# Clone the repository
git clone https://github.com/bansalsangani09/Smart-Leads-Dashboard.git
cd Smart-Leads-Dashboard

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running Locally

**1. Start the Backend:**
```bash
cd backend
npm run dev
# Server starts on http://localhost:5000
# Database auto-seeds Admin & Sales demo users on first run
```

**2. Start the Frontend:**
```bash
cd frontend
npm run dev
# App opens on http://localhost:5173
```

---

## Docker Deployment

Run the entire stack with a single command:

```bash
docker compose up --build
```

| Service | URL |
|---|---|
| Frontend (Nginx) | `http://localhost:8080` |
| Backend (API) | `http://localhost:5000` |

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | API server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/smartleads` |
| `JWT_SECRET` | Token signing secret | `your_secret_key` |
| `NODE_ENV` | Runtime environment | `development` |
| `CLIENT_URL` | Frontend origin for CORS | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## Technology Decisions

| Decision | Chosen | Reasoning |
|---|---|---|
| **State Management** | React Query | For a CRUD app, server-state caching eliminates Redux boilerplate. Automatic refetch, mutations, and cache invalidation in ~40 lines. |
| **Validation** | Joi (both layers) | Backend validation is the security boundary; frontend validation provides instant UX. Separate schemas because their purposes differ. |
| **Auth Storage** | localStorage | Acceptable for B2B internal tools. HttpOnly cookies add CORS complexity without proportionate risk reduction for this use case. |
| **Dark Mode** | Tailwind `dark:` | Zero-runtime CSS solution. Theme persists in localStorage; no flash of unstyled content. |
| **Docker Build** | Multi-stage | Frontend compiles to ~25MB Nginx image vs shipping a 1GB+ Node.js dev image. |

---

## Security

| Measure | Implementation |
|---|---|
| **Password Hashing** | Bcrypt with 10 salt rounds |
| **Stateless Auth** | JWT with configurable expiration |
| **RBAC** | Route-level (`restrictTo`) + field-level (Sales users can only update `status`) |
| **Input Validation** | Joi schemas at both frontend and backend boundaries |
| **Environment Isolation** | `.env` files gitignored; `.env.example` templates tracked |
| **Error Suppression** | Stack traces hidden in production mode |

---

## Performance Optimizations

| Optimization | Description |
|---|---|
| **Server-Side Pagination** | Only fetches the requested page via `skip` + `limit` — never loads full dataset |
| **Debounced Search** | 500ms `useDebounce` hook prevents API spam during typing |
| **React Query Caching** | `placeholderData` provides instant UI during page transitions; background refetch keeps data fresh |
| **MongoDB Aggregation** | Leaderboard and filtered queries use aggregation pipelines for single-query execution |
| **Multi-Stage Docker** | Production images are minimal (~25MB for frontend, ~150MB for backend) |

---

## Testing

The application is designed for testability through strict layer separation:

| Layer | Framework | Coverage Target |
|---|---|---|
| Backend Services | Jest + ts-jest | 70% line coverage |
| API Integration | Supertest + mongodb-memory-server | Auth + CRUD flows |
| Frontend Components | Vitest + React Testing Library | Form validation, RBAC rendering |
| E2E Flows | Playwright | Login → CRUD → Export lifecycle |

---

## Future Improvements

- [ ] Redis caching for high-traffic read endpoints
- [ ] Structured logging with Pino + request correlation IDs
- [ ] Sentry integration for production error tracking
- [ ] API versioning (`/api/v1/`)
- [ ] Soft delete with `isDeleted` flag and audit trail
- [ ] Rate limiting on authentication endpoints
- [ ] Helmet middleware for security headers
- [ ] CI/CD pipeline with GitHub Actions
- [ ] WebSocket notifications for real-time lead updates
- [ ] Role-based dashboard customization

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit using Conventional Commits (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <a href="https://digitalheroesco.com" target="_blank">
    <strong>Built for Digital Heroes Training Task</strong>
  </a>
</p>
