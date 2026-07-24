# Smart Leads Dashboard — System Architecture

## Full System Architecture Diagram

```mermaid
graph TD
    subgraph Client["Browser (Client)"]
        USER["👤 User"]
    end

    subgraph Docker_Frontend["Docker Container — Nginx"]
        NGINX["Nginx Reverse Proxy<br/>(Static File Server)"]
        subgraph React_App["React 19 Frontend"]
            ROUTER["React Router<br/>(AppRoutes + ProtectedRoute)"]
            PAGES["Pages<br/>(Login, Register, Dashboard,<br/>Leads, LeadDetails)"]
            COMPONENTS["Components<br/>(Common, Layout, Leads)"]
            CONTEXT["AuthContext<br/>(JWT Session State)"]
            HOOKS["Custom Hooks<br/>(useAuth, useLeads, useDebounce)"]
            RQ["React Query<br/>(TanStack Query v5)"]
            AXIOS["Axios Instance<br/>(Token Interceptor)"]
            VALIDATION_FE["Joi Validation<br/>(Frontend Schemas)"]
        end
    end

    subgraph Docker_Backend["Docker Container — Node.js"]
        subgraph Express_API["Express.js REST API"]
            ROUTE_DEF["Route Definitions<br/>(auth.routes, lead.routes)"]
            
            subgraph Middleware["Middleware Pipeline"]
                CORS["CORS"]
                AUTH_MW["Auth Middleware<br/>(JWT Verify + User Hydration)"]
                ROLE_MW["Role Middleware<br/>(restrictTo Admin/Sales)"]
                VAL_MW["Validation Middleware<br/>(Joi Schema Enforcement)"]
                ERR_MW["Error Middleware<br/>(Centralized Error Handler)"]
            end

            subgraph Controllers["Controllers (Transport Layer)"]
                AUTH_CTRL["Auth Controller<br/>(register, login, getMe)"]
                LEAD_CTRL["Lead Controller<br/>(CRUD, Export)"]
            end

            subgraph Services["Services (Business Layer)"]
                AUTH_SVC["Auth Service<br/>(register, login, profile)"]
                LEAD_SVC["Lead Service<br/>(getLeads, create, update,<br/>delete, export)"]
            end

            subgraph Data["Data Layer"]
                USER_MODEL["User Model<br/>(Mongoose Schema)"]
                LEAD_MODEL["Lead Model<br/>(Mongoose Schema)"]
            end
        end

        JWT_UTIL["JWT Utility<br/>(Token Generation)"]
        BCRYPT["Bcrypt<br/>(Password Hashing)"]
        CSV_UTIL["CSV Export Utility<br/>(json2csv)"]
        ENV_CONFIG["Environment Config<br/>(env.ts)"]
    end

    subgraph Database["Cloud Infrastructure"]
        MONGODB[("MongoDB Atlas<br/>(Document Database)")]
    end

    %% Client Flow
    USER -->|"HTTPS"| NGINX
    NGINX -->|"Serves SPA"| ROUTER
    ROUTER --> PAGES
    PAGES --> COMPONENTS
    PAGES --> HOOKS
    HOOKS --> RQ
    RQ --> AXIOS
    CONTEXT -.->|"Provides User"| PAGES
    VALIDATION_FE -.->|"Validates Input"| COMPONENTS

    %% API Communication
    AXIOS -->|"HTTP + Bearer Token"| ROUTE_DEF

    %% Middleware Chain
    ROUTE_DEF --> CORS
    CORS --> AUTH_MW
    AUTH_MW --> ROLE_MW
    ROLE_MW --> VAL_MW
    VAL_MW --> Controllers

    %% Controller to Service
    AUTH_CTRL --> AUTH_SVC
    LEAD_CTRL --> LEAD_SVC

    %% Service to Data
    AUTH_SVC --> USER_MODEL
    LEAD_SVC --> LEAD_MODEL

    %% Service to Utilities
    AUTH_SVC --> JWT_UTIL
    AUTH_SVC --> BCRYPT
    LEAD_SVC --> CSV_UTIL

    %% Data to Database
    USER_MODEL --> MONGODB
    LEAD_MODEL --> MONGODB

    %% Error Flow
    Controllers -.->|"Errors"| ERR_MW

    %% Styling
    style Client fill:#f0f9ff,stroke:#3b82f6,stroke-width:2px
    style Docker_Frontend fill:#eef2ff,stroke:#6366f1,stroke-width:2px
    style Docker_Backend fill:#f0fdf4,stroke:#22c55e,stroke-width:2px
    style Database fill:#fffbeb,stroke:#f59e0b,stroke-width:2px
    style Middleware fill:#fef2f2,stroke:#ef4444,stroke-width:1px
    style Services fill:#f0fdf4,stroke:#16a34a,stroke-width:1px
```

---

## Component Responsibilities

| Component | Layer | Responsibility |
|---|---|---|
| **Nginx** | Infrastructure | Serves the production React build as static files. Acts as a reverse proxy in Docker. |
| **React Router** | Frontend / Routing | Client-side routing with `ProtectedRoute` guards that redirect unauthenticated users. |
| **React Query (TanStack)** | Frontend / State | Manages all server state: caching, background refetching, pagination transitions, and mutation lifecycle. |
| **Axios Instance** | Frontend / HTTP | Singleton HTTP client with a request interceptor that injects the JWT Bearer token from `localStorage`. |
| **AuthContext** | Frontend / State | Provides global `user` object and `login`/`logout` functions via React Context. |
| **Joi Validation (FE)** | Frontend / Validation | Client-side form validation for instant UX feedback before hitting the API. |
| **CORS Middleware** | Backend / Security | Restricts cross-origin requests to known frontend domains. |
| **Auth Middleware** | Backend / Security | Extracts the JWT from the `Authorization` header, verifies it, and hydrates `req.user`. |
| **Role Middleware** | Backend / Authorization | Enforces RBAC by checking `req.user.role` against an allowed roles whitelist. |
| **Validation Middleware** | Backend / Input | Runs Joi schemas against `req.body` and returns 400 errors with field-level messages. |
| **Error Middleware** | Backend / Error Handling | Catches all thrown errors, formats them into a consistent JSON response, and suppresses stack traces in production. |
| **Controllers** | Backend / Transport | Parse HTTP requests, delegate to Services, and format HTTP responses. Zero business logic. |
| **Services** | Backend / Business | Contain all business rules: duplicate checking, RBAC field restrictions, score calculation, pagination logic. |
| **Mongoose Models** | Backend / Data | Define MongoDB document schemas with TypeScript interfaces for type-safe database operations. |
| **JWT Utility** | Backend / Auth | Generates signed JWT tokens with configurable expiration using `jsonwebtoken`. |
| **Bcrypt** | Backend / Security | Hashes passwords with 10 salt rounds and provides comparison for login verification. |
| **MongoDB Atlas** | Infrastructure / Database | Cloud-hosted document database storing Users and Leads collections with replica sets. |
| **Docker** | Infrastructure / Deployment | Multi-stage builds: frontend compiles to Nginx container (~25MB), backend runs as Node.js container. |

---

## Data Flow Summary

```mermaid
sequenceDiagram
    participant Browser
    participant Nginx
    participant ReactApp as React + React Query
    participant Axios
    participant Express
    participant AuthMW as Auth Middleware
    participant RoleMW as Role Middleware
    participant ValMW as Validation MW
    participant Controller
    participant Service
    participant Model as Mongoose Model
    participant MongoDB

    Browser->>Nginx: HTTPS Request
    Nginx->>ReactApp: Serve SPA
    ReactApp->>Axios: API call via hook
    Axios->>Express: HTTP + Bearer Token
    Express->>AuthMW: Verify JWT
    AuthMW->>RoleMW: Check user role
    RoleMW->>ValMW: Validate body
    ValMW->>Controller: Parsed request
    Controller->>Service: Business operation
    Service->>Model: Database query
    Model->>MongoDB: Mongoose operation
    MongoDB-->>Model: Document(s)
    Model-->>Service: Typed result
    Service-->>Controller: Business result
    Controller-->>Browser: JSON Response
```
