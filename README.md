# GigFlow – Smart Leads Dashboard

A full-stack, enterprise-grade Lead Management application featuring role-based access control (RBAC), a real-time agent leaderboard, search, server-side pagination, filters, and dynamic dark mode. Built with the MERN Stack and strictly structured around Clean Architecture.

---

## Tech Stack

### Frontend
- **React.js** (v18)
- **TypeScript** (strictly typed)
- **TailwindCSS** (styling & themes)
- **TanStack React Query** (state management & caching)
- **React Router** (routing & guards)
- **Axios** (API communication)
- **Lucide React** (icons)
- **React Hot Toast** (notifications)

### Backend
- **Node.js** (v20)
- **Express.js** (API framework)
- **MongoDB & Mongoose** (database & schemas)
- **JWT Authentication** (stateless sessions)
- **Bcrypt** (password hashing)
- **Joi Validation** (request payloads)

### DevOps & Deployment
- **Docker & Docker Compose** (containerization)
- **Nginx** (reverse proxy & static server)

---

## Key Features & RBAC Design
1. **JWT Authentication & RBAC**: Stateless secure authentication.
   - **Sales Users** can view leads and update *only* the lead status.
   - **Admins** have full CRUD capabilities, including creating, editing all details, exporting data, and deleting leads.
2. **Interactive Leaderboard**: Tracks agent sales performance in real-time.
3. **Robust Server-Side Pagination**: Highly performant search/pagination built with MongoDB aggregation.
4. **Joi Schema Validation**: Validation at both frontend and backend entry points to prevent invalid/malicious payloads.
5. **State Management**: Built globally using **React Query** for caching, background updates, and mutations.
6. **Dark Mode**: Slick dark/light theme switching persisting in localStorage.
7. **CSV Export**: Securely download custom-filtered lead exports directly as CSV files.

---

## API Features
- **RESTful API Architecture**: Strict adherence to REST principles.
- **Role-Based Authorization**: Route-level and controller-level access controls.
- **Centralized Error Handling**: Middleware-based standardized error formatting.
- **Dynamic Search & Multi-Filters**: Debounced search and multi-select filtering operating in combination.
- **Safe Environment Handling**: Clean separation of environment variables.

---

## Directory Structure

```
smart-leads-dashboard/
├── frontend/             # Vite + React + TS Frontend
│   └── src/
│       ├── api/          # Server interaction API layers
│       ├── components/   # Structured atomic components (common, layout, leads)
│       ├── pages/        # Views (Login, Register, Dashboard, Leads)
│       ├── hooks/        # React Query custom queries & hooks
│       ├── routes/       # React Router entry points and guards
│       ├── context/      # Authentication context
│       └── validations/  # Frontend Joi validation schemas
│
└── backend/              # Node.js + Express + Mongoose Backend
    └── src/
        ├── config/       # Databases & Env configuration
        ├── controllers/  # API Route logic controllers
        ├── services/     # Pure database query services
        ├── middleware/   # Authentication, RBAC, Validation, Error Handling
        ├── validators/   # Joi Schema validations
        ├── models/       # Mongoose schemas
        └── seed/         # Initial DB Seeding script
```

---

## Environment Variables Setup

### Backend Environment Variables (`backend/.env`)
Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smartleads
JWT_SECRET=supersecretkey_smartleads
CLIENT_URL=https://smart-leads-dashboard-tan.vercel.app
```

### Frontend Environment Variables (`frontend/.env`)
Create a `.env` file in the `frontend/` directory:
```env
VITE_API_URL=https://smart-leads-dashboard-4xyj.onrender.com/api
```

---

## Quick Start (Local Run)

### 1. Database Seeding
To populate the database with the pre-configured demo users:
```bash
cd backend
npm run dev
```

**Demo Credentials**:
* **Admin**: `admin@test.com` / `Admin@123`
* **Sales User**: `sales@test.com` / `Sales@123`

### 2. Running Locally
**Backend**:
```bash
cd backend
npm install
npm run dev
```

**Frontend**:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Docker Setup

Run the entire stack in isolated Docker containers:
```bash
# In the root directory:
docker compose up --build
```
This launches:
* **Backend** on `http://localhost:5000`
* **Frontend** on `http://localhost:8080` (served via Nginx)

---

## API Endpoints Documentation

### Authentication
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user (Admin or Sales User) |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT token |

### Leads
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/leads` | All Roles | Get paginated, searched, and filtered leads |
| `GET` | `/api/leads/export` | Admin Only | Export current filtered leads to CSV format |
| `GET` | `/api/leads/:id` | All Roles | Get full details of a specific lead |
| `POST` | `/api/leads` | Admin Only | Create a new lead |
| `PUT` | `/api/leads/:id` | All Roles | Update lead (Sales: status only \| Admin: all fields) |
| `DELETE` | `/api/leads/:id` | Admin Only | Permanently delete a lead |

---

## Live Demo Links
* **Frontend Application**: https://smart-leads-dashboard-tan.vercel.app
* **Backend API Server**: https://smart-leads-dashboard-4xyj.onrender.com

