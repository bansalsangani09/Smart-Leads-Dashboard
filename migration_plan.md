# Phased Migration Plan
## Smart Leads Dashboard — Infrastructure & Reliability Hardening

| Field | Detail |
|---|---|
| **Document Classification** | Internal — Engineering Leadership |
| **Date** | July 24, 2026 |
| **Author** | Staff Software Engineer, Technical Architecture |
| **System** | Smart Leads Dashboard |
| **Goal** | Zero-downtime operational hardening and feature migration |

---

## 1. Executive Summary

The Smart Leads Dashboard has successfully launched and is actively serving production traffic. The core MERN architecture is solid, leveraging Clean Architecture principles, strict TypeScript discipline, and effective state management via React Query. 

This Phased Migration Plan outlines the engineering roadmap to transition the application from a "functioning v1" to a **highly reliable, observable, and enterprise-grade system**. Based on the recent Software Engineering Assessment, this migration prioritizes immediate security remediation (secrets management), establishing a testing and CI/CD safety net, integrating comprehensive observability, and implementing data integrity safeguards (soft deletes, audit logs) — all while enforcing a strict **zero-downtime** requirement for current users.

The migration is structured across three phases (Week 1, Month 1, Quarter 1) requiring an estimated 20–25 engineering days.

---

## 2. Migration Objectives

1.  **Eliminate Security Vulnerabilities:** Remove hardcoded secrets from version control and implement network-level security hardening (Rate Limiting, Helmet, restrictive CORS).
2.  **Establish Deployment Confidence:** Implement automated testing (70% coverage target for core services) and CI/CD pipelines to prevent regressions.
3.  **Achieve Full Observability:** Integrate structured logging, APM, and error tracking to reduce Mean Time to Detect (MTTD) from hours to minutes.
4.  **Ensure Data Integrity:** Transition from hard deletes to soft deletes and implement comprehensive audit logging for all mutations.
5.  **Scale Performance:** Implement database indexing and Redis caching to support future traffic growth without degrading response times.

---

## 3. Migration Principles

To ensure zero downtime and maintain engineering velocity, all work will adhere to the following principles:

*   **Zero Downtime Deployments:** Infrastructure changes (e.g., Redis deployment) and schema migrations (e.g., Soft Delete) must be non-breaking and backwards-compatible.
*   **Strangler Fig Pattern:** New patterns (like structured logging or error boundaries) will be introduced alongside existing code, then incrementally rolled out across modules.
*   **Test-Driven Foundation:** No new features or migrations will be merged without accompanying unit/integration tests covering the new behavior.
*   **Infrastructure as Code (IaC):** Configuration changes (CI/CD, Docker hardening) must be codified and reviewable.
*   **Shift-Left Security:** Security checks (linting, secret scanning) will be enforced at the pre-commit and PR pipeline stages.

---

## 4. Phase 1: Week 1 Roadmap (Critical Security & Foundations)

**Focus:** Immediate remediation of the Docker Compose secret exposure, API boundary hardening, and establishing the testing/CI baseline.

### Goals
*   Secure production credentials.
*   Prevent basic abuse vectors (brute-force, cross-origin abuse).
*   Create the foundation for automated quality gates.

### Tasks
1.  Rotate MongoDB and JWT secrets; migrate from `docker-compose.yml` to gitignored `.env` variables.
2.  Implement `express-rate-limit` for `/auth` (strict) and global API (standard).
3.  Integrate `helmet` and configure strict CORS policies.
4.  Apply compound and text indexes to the `Lead` and `User` MongoDB collections.
5.  Set up Jest environment; write initial integration tests for the Authentication flow.
6.  Configure GitHub Actions (or equivalent) for basic CI (linting, type checking, test execution).

### Deliverables
*   Updated `docker-compose.yml` using variable interpolation.
*   New middleware configurations (`rateLimit`, `helmet`, `cors`).
*   Mongoose schema updates with `index()` definitions.
*   Jest configuration and `/test/auth.test.ts`.
*   `.github/workflows/ci.yml`.

### Risks & Mitigation
*   **Risk:** Aggressive rate limiting blocks legitimate users.
    *   **Mitigation:** Deploy limits in "report-only" mode first (logging hits instead of blocking) to establish a baseline, then enforce.
*   **Risk:** Strict CORS blocks legitimate frontend traffic.
    *   **Mitigation:** Verify `CLIENT_URL` environment variables in all environments before deployment.

### Rollback Strategy
*   Infrastructure/Code changes can be immediately reverted via Git. Old credentials remain active for 24 hours (where possible) before permanent rotation to allow rapid fallback.

### Success Metrics
*   Secrets removed from Git history.
*   Zero unauthorized cross-origin requests.
*   CI pipeline successfully runs on every PR.

### Engineering Effort
*   ~3–4 Days (1 Engineer)

---

## 5. Phase 2: Month 1 Roadmap (Observability & Coverage)

**Focus:** Gaining visibility into production behavior, expanding the test safety net, and implementing data safety mechanisms.

### Goals
*   Eliminate "blind" operations by capturing structured logs and exceptions.
*   Achieve 70% test coverage on core services.
*   Prevent accidental data loss.

### Tasks
1.  Integrate `pino` for structured JSON logging and `pino-http` for request tracking.
2.  Integrate Sentry SDK for backend and frontend error tracking.
3.  Add `/health` and `/readiness` endpoints to the Express API.
4.  Write comprehensive unit tests for `LeadService` and component tests for `LeadForm`.
5.  Implement Soft Delete: add `isDeleted`, `deletedAt`, `deletedBy` fields to Mongoose schemas.
6.  Update `LeadService` queries to filter out `isDeleted: true` records.
7.  Implement API Versioning (`/api/v1/`).
8.  Implement React Error Boundary on the frontend.

### Deliverables
*   `logger.ts` configuration and middleware integration.
*   Sentry initialization code in `server.ts` and `main.tsx`.
*   Extensive test suites (`/test/services`, `/test/components`).
*   Schema migrations and updated Service methods for Soft Delete.
*   Refactored route definitions (`/api/v1/...`).

### Risks & Mitigation
*   **Risk:** Soft delete migration misses queries, inadvertently exposing deleted records.
    *   **Mitigation:** Implement Mongoose query middleware (`pre('find')`) to automatically append `{ isDeleted: { $ne: true } }` globally.
*   **Risk:** API Versioning breaks frontend requests.
    *   **Mitigation:** Maintain the unversioned `/api/` endpoints temporarily, mapping them to `/v1/` logic, while updating the frontend `VITE_API_URL`.

### Rollback Strategy
*   If logging/monitoring causes performance degradation, feature flags or environment variables can instantly disable the transports.

### Success Metrics
*   MTTD drops significantly; all errors generate Sentry alerts.
*   70% code coverage reported by CI.
*   Deleted leads are recoverable via database admin tools.

### Engineering Effort
*   ~8–10 Days (1–2 Engineers)

---

## 6. Phase 3: Quarter 1 Roadmap (Scale & Polish)

**Focus:** Performance optimization, advanced reliability, and production hardening.

### Goals
*   Decouple read performance from MongoDB.
*   Establish a comprehensive audit trail for compliance.
*   Harden Docker deployment for enterprise environments.

### Tasks
1.  Deploy a Redis instance and integrate caching for `GET /leads` and Leaderboard endpoints.
2.  Implement Audit Logging middleware/service to record all state mutations (Create, Update, Delete).
3.  Configure automated E2E tests using Playwright.
4.  Integrate Application Performance Monitoring (APM) (e.g., Datadog or New Relic).
5.  Harden Docker Compose: define resource limits (CPU/Memory), health checks, and restart policies.
6.  Configure custom Nginx `nginx.conf` for gzip compression, proper caching headers, and security headers.

### Deliverables
*   Redis connection module and caching middleware.
*   `AuditLog` Mongoose schema and logging interceptors.
*   Playwright test scripts.
*   APM agent configuration.
*   Updated `docker-compose.yml` and `nginx.conf`.

### Risks & Mitigation
*   **Risk:** Cache invalidation bugs cause stale data in the dashboard.
    *   **Mitigation:** Start with short TTLs (e.g., 60 seconds) before implementing complex event-driven invalidation logic.
*   **Risk:** Audit logs consume excessive database storage.
    *   **Mitigation:** Implement a TTL index on the Audit collection (e.g., expire after 90 days).

### Rollback Strategy
*   Redis caching can be bypassed via configuration flag if cache poisoning or connection issues occur. Nginx config rollbacks can be applied via Docker image revert.

### Success Metrics
*   `GET /leads` average response time reduced by >50%.
*   Full historical auditability of all lead mutations.
*   E2E tests executing successfully on staging environments.

### Engineering Effort
*   ~8–12 Days (1–2 Engineers)

---

## 7. Migration Logistics & Tracking

### 7.1 Timeline & Priority Matrix

| Phase | Priority | Epic | Est. Duration | Target Completion |
| :--- | :---: | :--- | :--- | :--- |
| **Week 1** | **P0** | Secrets Rotation & Env Mgmt | 1 Day | End of Week 1 |
| **Week 1** | **P1** | Security Hardening (Rate Limit, Helmet) | 1 Day | End of Week 1 |
| **Week 1** | **P1** | CI Pipeline & Basic Tests | 2 Days | End of Week 1 |
| **Month 1** | **P1** | Soft Delete Migration | 2 Days | Week 2 |
| **Month 1** | **P2** | Logging & Error Tracking | 2 Days | Week 3 |
| **Month 1** | **P2** | 70% Test Coverage & Versioning | 5 Days | Week 4 |
| **Quarter 1** | **P2** | Redis Caching implementation | 3 Days | Month 2 |
| **Quarter 1** | **P3** | Audit Logging | 2 Days | Month 2 |
| **Quarter 1** | **P3** | E2E Testing & Docker Hardening | 4 Days | Month 3 |

### 7.2 Dependency Diagram

```mermaid
graph TD
    A[Secrets Management] --> B[CI/CD Pipeline]
    B --> C[Security Hardening]
    C --> D[Testing Foundation]
    
    D --> E[Structured Logging]
    D --> F[Soft Delete Migration]
    
    E --> G[Sentry/APM Integration]
    F --> H[API Versioning]
    
    H --> I[Audit Logging]
    G --> J[Redis Caching]
    
    I --> K[E2E Testing]
    J --> L[Docker Hardening]

    style A fill:#ef4444,color:#fff
    style B fill:#ef4444,color:#fff
    style C fill:#f59e0b,color:#fff
    style D fill:#f59e0b,color:#fff
    style E fill:#f59e0b,color:#fff
    style F fill:#f59e0b,color:#fff
    style G fill:#3b82f6,color:#fff
    style J fill:#3b82f6,color:#fff
```

### 7.3 Gantt Chart

```mermaid
gantt
    title Smart Leads Hardening Roadmap
    dateFormat  YYYY-MM-DD
    
    section Week 1 (Critical)
    Secrets & Network Security :a1, 2026-07-25, 2d
    DB Indexes                 :a2, after a1, 1d
    CI Pipeline & Initial Tests:a3, after a2, 2d
    
    section Month 1 (Foundation)
    Structured Logging & Sentry:b1, 2026-07-30, 3d
    Soft Delete Migration      :b2, after b1, 2d
    Core Test Coverage Target  :b3, after b2, 5d
    API Versioning & Error B.  :b4, after b3, 2d
    
    section Quarter 1 (Scale)
    Redis Caching              :c1, 2026-08-15, 4d
    Audit Logging              :c2, after c1, 3d
    Playwright E2E             :c3, after c2, 4d
    APM & Docker Hardening     :c4, after c3, 3d
```

### 7.4 Risk Matrix

| Risk Scenario | Probability | Impact | Mitigation Strategy |
| :--- | :---: | :---: | :--- |
| **Accidental Secret Exposure (Regression)** | Low | Critical | Pre-commit hooks (`gitleaks`), CI secret scanning. |
| **Redis Cache Stale Data** | Medium | Medium | Short TTLs initially; rigorous invalidation testing. |
| **Soft Delete Query Misses** | Medium | High | Use global Mongoose query middleware for enforcement. |
| **Rate Limiter Blocking Users** | Low | High | Deploy in Log-Only mode first; monitor metrics. |
| **CI/CD Pipeline Bottlenecks** | High | Low | Cache node_modules; optimize Docker build steps. |

---

## 8. Expected Outcomes

Upon completion of this phased migration, the Smart Leads Dashboard will realize significant improvements across four key dimensions:

### 8.1 Engineering Benefits
*   **Deployment Confidence:** Releases will shift from "faith-based" manual testing to automated, CI/CD-gated deployments backed by 70%+ test coverage.
*   **Developer Velocity:** Clear API versioning and automated linting/testing will reduce onboarding time and PR review friction.

### 8.2 Performance Improvements
*   **Reduced Database Load:** Redis caching will intercept up to 80% of read requests (especially the Leaderboard and paginated lead lists), allowing the database to scale efficiently.
*   **Query Optimization:** Compound indexes will prevent full-collection scans, maintaining sub-100ms query times as the dataset scales beyond 50k records.

### 8.3 Security Improvements
*   **Hardened Perimeter:** Strict CORS, Helmet headers, and Rate Limiting will proactively block common automated attacks and abuse.
*   **Secret Management:** Complete eradication of hardcoded secrets ensures compliance with enterprise security policies.

### 8.4 Maintainability Improvements
*   **Rapid Incident Response:** Structured logging combined with Sentry and APM will pinpoint errors immediately, providing full stack traces and request context.
*   **Data Safety:** Soft deletes and Audit logs provide a comprehensive safety net against accidental or malicious data modification.

---
*Prepared in accordance with standard enterprise architectural patterns. Prioritization derived from the July 2026 Software Assessment Report.*
