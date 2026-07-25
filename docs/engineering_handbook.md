# Engineering Standards & Team Adoption Guide
## Smart Leads Dashboard — Official Engineering Handbook

| Field | Detail |
|---|---|
| **Document Classification** | Engineering Organization Standards |
| **Date** | July 25, 2026 |
| **Author** | VP of Engineering & Principal Software Engineer |
| **System** | Smart Leads Dashboard |
| **Audience** | All Software Engineers, QA, DevOps, and Engineering Managers |

---

## 1. Executive Summary

Welcome to the Engineering Organization for the Smart Leads Dashboard. As we transition from building an initial product to scaling a highly reliable, enterprise-grade platform, our engineering culture must mature in tandem. Code is read far more often than it is written. Therefore, consistency, predictability, and rigorous standards are not bureaucratic overhead—they are the bedrock of high-velocity engineering teams.

This handbook establishes the unified technical standards and cultural expectations for our organization. It covers everything from how we name variables and structure folders, to how we deploy containers and monitor production. It is heavily influenced by practices at Google, Microsoft, and Amazon.

**This is a living document.** As our tooling evolves, so will these standards. However, the foundational principles detailed herein—Clean Architecture, strict type safety, and defensive security—are non-negotiable. 

---

## 2. Engineering Principles

We evaluate all technical decisions, pull requests, and architectural designs against these six core principles.

| Principle | Definition | Application in our Stack |
|---|---|---|
| **Clean Architecture** | Dependencies point inward. The domain layer has no knowledge of the transport layer. | Controllers handle HTTP; Services handle business rules; Repositories handle MongoDB. |
| **SOLID Principles** | SRP, OCP, LSP, ISP, DIP. | e.g., **SRP**: A component renders UI, a hook fetches data. Do not mix them. |
| **DRY** | Don't Repeat Yourself. | Extract common logic into `utils`, custom React hooks, or shared middleware. |
| **KISS** | Keep It Simple, Stupid. | Prefer readable, boring code over "clever" one-liners that take 10 minutes to decipher. |
| **YAGNI** | You Aren't Gonna Need It. | Do not build abstractions for hypothetical future use cases. Build for today's requirements. |
| **Separation of Concerns** | Distinct sections address separate concerns. | API validation lives in `validators/`, not inside the route handler. |

---

## 3. Project Folder Standards

A predictable folder structure minimizes cognitive load when navigating the repository.

### 3.1 Backend Structure
```text
backend/
├── src/
│   ├── config/          # Environment & infrastructure configs (db.ts, env.ts)
│   ├── controllers/     # HTTP request/response handling (LeadController.ts)
│   ├── interfaces/      # TypeScript interfaces (lead.interface.ts)
│   ├── middleware/      # Express middleware (auth, error, validation)
│   ├── models/          # Mongoose schemas (Lead.ts)
│   ├── repositories/    # Database query abstraction (LeadRepository.ts)
│   ├── routes/          # Express route definitions (lead.routes.ts)
│   ├── services/        # Business logic (LeadService.ts)
│   ├── utils/           # Shared helpers (pagination, AppError)
│   └── validators/      # Joi schemas (lead.validator.ts)
```

### 3.2 Frontend Structure
```text
frontend/
├── src/
│   ├── api/             # Axios API client calls (leadsApi.ts)
│   ├── components/      # React components divided by domain
│   │   ├── common/      # Reusable UI (Button, Modal, Input)
│   │   ├── layout/      # Navbar, Sidebar
│   │   └── leads/       # Domain-specific (LeadForm, LeadsTable)
│   ├── context/         # React Context providers (AuthContext)
│   ├── hooks/           # Custom hooks & React Query wrappers (useLeads)
│   ├── pages/           # Route entry points (Dashboard, Login)
│   ├── routes/          # React Router configurations
│   ├── styles/          # Tailwind globals
│   ├── types/           # TypeScript definitions
│   ├── utils/           # Pure function helpers (formatting, formatting)
│   └── validations/     # Frontend Joi schemas
```

---

## 4. Naming Conventions

Predictable naming is the easiest way to improve code readability.

| Entity | Convention | Example | Rule |
|---|---|---|---|
| **Variables** | `camelCase` | `totalLeads`, `userToken` | Use descriptive nouns. Avoid abbreviations like `tl`. |
| **Functions** | `camelCase` | `calculateScore()`, `fetchLeads()` | Must start with a verb (e.g., `get`, `create`, `is`). |
| **Components** | `PascalCase` | `LeadTable.tsx`, `Navbar.tsx` | Noun phrases matching the file name perfectly. |
| **Hooks** | `camelCase` | `useLeads()`, `useAuth()` | Must be prefixed with `use`. |
| **Files (React)** | `PascalCase` | `LeadCard.tsx` | Components and Pages only. |
| **Files (Logic)** | `camelCase` | `lead.service.ts`, `api.ts` | Services, utils, hooks, controllers. |
| **Interfaces/Types**| `PascalCase` | `IUser`, `LeadResponse` | Backend models prefix with `I`, frontend types do not. |
| **Env Vars** | `UPPER_SNAKE` | `JWT_SECRET`, `VITE_API_URL` | Constant values defined outside the runtime. |
| **API Endpoints** | `kebab-case` | `/api/v1/lead-status` | Plural nouns, lowercase, kebab-separated. |

---

## 5. TypeScript Standards

We use TypeScript to catch errors at compile time, not runtime. 

1. **No `any` Types:** Using `any` defeats the purpose of TypeScript. If the shape is unknown, use `unknown` and implement type guards.
2. **Strict Mode:** `tsconfig.json` must always have `"strict": true`.
3. **Explicit Return Types:** All exported functions and component declarations must explicitly define their return type.
4. **Prefer Interfaces over Types:** For object definitions, use `interface` to allow for declaration merging and better error messages.

---

## 6. React Standards

### 6.1 Component Design
*   **Presentational vs. Container:** Separate components that fetch data (Containers/Pages) from components that render UI (Presentational).
*   **Props Typing:** Always define a `[ComponentName]Props` interface.
*   **Max Lines:** Components should rarely exceed 150 lines. Extract sub-components.

### 6.2 State Management & React Query
*   **Server State:** Exclusively use `@tanstack/react-query` for all server interactions (fetching, caching, mutations). Do not use `useEffect` for data fetching.
*   **Client State:** Use `useState` for local component state. Use React Context solely for global static state (like Auth session or Theme).
*   **Custom Hooks:** Wrap all React Query calls in domain-specific hooks (e.g., `useLeads`). Components should never import `axios` directly.

### 6.3 Routing
*   Use `<ProtectedRoute>` wrappers to guard authenticated routes.
*   Lazy load page components using `React.lazy()` to optimize initial bundle sizes.

---

## 7. Backend Standards (Clean Architecture)

### 7.1 Separation of Layers

```mermaid
flowchart TD
    Req[HTTP Request] --> Route[Router]
    Route --> Val[Middleware Validation]
    Val --> Controller[Controller]
    Controller --> Service[Service]
    Service --> Repo[Repository]
    Repo --> DB[(MongoDB)]
```

*   **Controllers:** Parse `req.body`, `req.params`, `req.query`. Call the Service. Format the `res.status()`. **Zero business logic.**
*   **Services:** Execute business rules (e.g., calculating lead scores, triggering emails). **Zero HTTP awareness.**
*   **Repositories:** Execute Mongoose queries. **Zero business awareness.**

### 7.2 Validation & Models
*   Validate all incoming requests using Joi middleware *before* they reach the controller.
*   Keep Mongoose schemas clean. Do not implement complex business logic in Mongoose pre/post hooks; put that in the Service.

---

## 8. API Design Standards

### 8.1 REST Guidelines
*   **Nouns, not verbs:** Use `GET /leads`, not `POST /getLeads`.
*   **Versioning:** Always prefix routes: `/api/v1/...`
*   **Pagination:** All list endpoints must support `?page=1&limit=10`.
*   **Standardized Responses:** All responses must follow a consistent shape:
    ```json
    {
      "success": true,
      "message": "Lead fetched",
      "data": { ... }
    }
    ```

### 8.2 HTTP Status Codes
*   **200 OK:** Successful GET, PUT, DELETE
*   **201 Created:** Successful POST
*   **400 Bad Request:** Joi validation failure
*   **401 Unauthorized:** Missing or invalid JWT
*   **403 Forbidden:** Valid JWT, but insufficient role (RBAC)
*   **404 Not Found:** Resource does not exist
*   **409 Conflict:** Resource already exists (e.g., duplicate email)
*   **500 Internal Server Error:** Unhandled exception

---

## 9. Security Standards

Security is a baseline expectation, not a feature.

1.  **Secrets Management:** Never commit `.env` files. Never hardcode secrets in `docker-compose.yml` or source code. Use Azure Key Vault or AWS Secrets Manager in production.
2.  **Authentication:** JWTs must have expiration times (`expiresIn: '1h'`). 
3.  **Password Hashing:** Use `bcrypt` with a minimum of 10 salt rounds.
4.  **Network Perimeter:** 
    *   Deploy `helmet()` to set secure HTTP headers.
    *   Configure `cors()` to explicitly allow only the production `CLIENT_URL`.
    *   Deploy `express-rate-limit` on all endpoints, with aggressive limits on `/auth`.

---

## 10. Git Workflow & Collaboration

We use a modified **Git Flow** tailored for CI/CD environments.

### 10.1 Branch Naming
*   `feature/SLD-123-add-lead-export`
*   `bugfix/SLD-124-fix-pagination`
*   `hotfix/SLD-125-auth-crash`

### 10.2 Commit Message Convention (Conventional Commits)
*   `feat: add CSV export for leads`
*   `fix: resolve pagination offset calculation`
*   `chore: update dependencies`
*   `refactor: move business logic to lead service`

### 10.3 Pull Request Workflow

```mermaid
gitGraph
    commit
    branch feature/SLD-123
    checkout feature/SLD-123
    commit id: "feat: add export"
    commit id: "test: add export tests"
    checkout main
    merge feature/SLD-123 tag: "v1.1.0"
```

1. Create a feature branch from `main`.
2. Push commits.
3. Open a PR. CI pipeline automatically runs tests and linters.
4. Require at least **1 approving review** from a peer.
5. Squash and merge into `main`.

---

## 11. Code Review Checklist (SOP)

Reviewers, check PRs against this list before approving:

* [ ] **Architecture:** Are controllers thin? Is logic in the Service layer?
* [ ] **Testing:** Does this PR include unit/integration tests for the new code?
* [ ] **Security:** Are there any exposed secrets? Are new endpoints protected by auth/role middleware?
* [ ] **Types:** Are TypeScript types explicit? No `any` used?
* [ ] **Performance:** Does the database query have an index? Is it an N+1 query?
* [ ] **Style:** Does the code pass the linter without warnings?

---

## 12. Testing Standards

"Untested code is broken code." We target **70% line coverage** for the backend Service layer.

| Test Type | Tool | Target Coverage | Description |
|---|---|---|---|
| **Unit Tests** | Jest + ts-jest | Services, Utils, Hooks | Mock databases and network. Test business logic in isolation. |
| **Integration Tests** | Supertest | API Endpoints | Spin up in-memory MongoDB. Test Request -> DB -> Response flow. |
| **Component Tests** | React Testing Library | Complex UI (LeadForm) | Render component, simulate user typing, assert state changes. |
| **E2E Tests** | Playwright | Critical Paths (Login, Export) | Full browser automation against a staging environment. |

---

## 13. Logging & Monitoring Standards

*   **Logging:** Use `pino` for backend logging. Log in JSON format in production. 
    *   Do NOT use `console.log`.
    *   Never log PII (Personally Identifiable Information) or passwords.
*   **Monitoring (APM):** Integrate Datadog or New Relic. Ensure all Express routes are instrumented to track latency and throughput.
*   **Error Tracking:** Integrate Sentry. Both frontend unhandled exceptions and backend 500s must trigger a Sentry alert to the engineering Slack channel.

---

## 14. Docker & CI/CD Standards

### 14.1 Docker
*   Use multi-stage builds to keep production image sizes small.
*   Run containers as non-root users (`USER node`).
*   Always define resource limits (`deploy.resources.limits`) in Compose/Kubernetes.

### 14.2 CI/CD (GitHub Actions)
Every PR triggers the CI pipeline:
1. Check format (Prettier)
2. Lint (ESLint)
3. Type Check (`tsc --noEmit`)
4. Run Unit & Integration Tests (`npm test`)
5. Build Docker Image (Dry Run)
*Merging is blocked if any step fails.*

---

## 15. Definition of Done (DoD)

A Jira ticket is not "Done" when the code works on your laptop. A ticket is Done when:
1. Code is written and adheres to Engineering Standards.
2. Unit and Integration tests are written and passing.
3. Code is reviewed and approved by at least 1 peer.
4. CI pipeline passes.
5. Code is merged into `main`.
6. Feature is deployed to Staging and verified by QA/Product.

---

## 16. Engineering Metrics

We track these metrics at the organization level to measure our health, not to punish individuals.

| Metric | Target | Why we track it |
|---|---|---|
| **Test Coverage** | > 70% | Measures risk of regression on refactors. |
| **Build Success Rate** | > 90% | High failure rates indicate flaky tests or local dev discrepancies. |
| **PR Review Time** | < 24 hours | Prevents bottlenecks and context-switching. |
| **Deployment Frequency** | Multiple/Day | Smaller, frequent deployments are safer than massive weekly batches. |
| **MTTR (Mean Time to Recovery)** | < 30 mins | Measures observability effectiveness and rollback speed. |

---

## 17. Team Adoption Strategy (Change Management)

Introducing strict standards to a team accustomed to rapid, unstructured development often faces friction. Engineering leadership must navigate this through empathy, education, and tooling.

### 17.1 Common Objections & Leadership Responses

| Objection | The "Why" behind the resistance | Leadership Response |
|---|---|---|
| *"Clean Architecture requires too many files. It's slowing me down."* | Engineers feel boilerplate is counterproductive to feature delivery. | "It slows down typing, but speeds up reading, debugging, and testing. The time saved in QA and bug fixing vastly outweighs the setup time." |
| *"Why do I need tests? My code works."* | Engineers view testing as a separate QA function rather than a development practice. | "Tests aren't just for today; they protect your code from the developer who edits this file 6 months from now. They are living documentation." |
| *"TypeScript is too strict, `any` is faster."* | Frustration with complex compiler errors stopping execution. | "TypeScript catches bugs in milliseconds that would take hours to track down in production. We can pair program on complex types." |

### 17.2 The 4-Step Adoption Framework

```mermaid
flowchart TD
    A[1. Align & Educate] --> B[2. Automate the Baseline]
    B --> C[3. Coach via Code Review]
    C --> D[4. Measure & Celebrate]
```

1. **Align & Educate:** Do not impose standards as dictatorial rules. Explain the *cost of technical debt* (e.g., "Remember that bug last week? Clean architecture prevents that.") Hold a kickoff workshop.
2. **Automate the Baseline:** Do not rely on humans to enforce formatting or typing. Set up Prettier, ESLint, and Husky pre-commit hooks. If the tools enforce the rules, PR reviews remain focused on logic, not syntax.
3. **Coach via Code Review:** Managers and Staff Engineers must lead by example. Use PRs as teaching moments. Provide links to documentation instead of just rejecting code.
4. **Measure & Celebrate:** Highlight wins in weekly standups. "Because Jane wrote that unit test, CI caught a regression before it hit production!"

### 17.3 Ongoing Cadence
*   **Weekly Engineering Sync (45 mins):** 15 minutes dedicated to sharing a technical learning or architectural deep dive.
*   **Pair Programming:** Pair senior engineers with juniors when implementing the first few features under the new Clean Architecture paradigm.

---

## 18. The 90-Day Engineering Culture Plan

Implementing these standards takes time. This is the 90-day roadmap for cultural and technical adoption.

### Month 1: Foundation & Tooling (Friction Reduction)
*   **Goal:** Make doing the right thing the easiest thing.
*   **Actions:**
    *   Deploy ESLint, Prettier, and Husky hooks across the repo.
    *   Set up GitHub Actions to block PRs on lint/type errors.
    *   Conduct the "Clean Architecture" workshop.
    *   *Rule:* No new code can be committed without passing the automated linters.

### Month 2: The Testing Shift (Safety Net)
*   **Goal:** Transition the team mindset to Test-Driven Development (TDD).
*   **Actions:**
    *   Set up Jest and React Testing Library templates.
    *   Implement coverage reporting in PRs (Codecov).
    *   *Rule:* Every new PR must include tests for new logic. Legacy code is exempt until touched.

### Month 3: Observability & Mastery (Enterprise Ready)
*   **Goal:** Engineers proactively monitor their code in production.
*   **Actions:**
    *   Roll out Sentry and Datadog.
    *   Train engineers on reading traces and logs.
    *   Implement On-Call rotations.
    *   *Rule:* Engineers must review APM dashboards post-deployment to verify feature stability.

---

## 19. Final Recommendations for Leadership

To successfully shepherd the Smart Leads Dashboard into its enterprise phase, Engineering Managers must focus on **psychological safety**. 

When a junior engineer writes a 200-line monolithic controller, they did not do it maliciously; they did it because it was the fastest path to fulfilling a product requirement. 

Your job as an engineering leader is to change the environment so that the *easiest path* is also the *architecturally correct path*. Provide code snippets, scaffold generator CLI tools for Clean Architecture (e.g., `npm run generate:feature`), and foster a culture where asking for architectural advice before writing code is highly rewarded.

By enforcing the standards in this handbook with empathy and automated tooling, the Smart Leads Dashboard team will achieve high velocity, exceptional reliability, and a world-class engineering culture.
