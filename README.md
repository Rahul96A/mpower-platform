# mPower Platform (AetherCC)

**Production-grade, cost-optimized, multi-tenant Contact Center as a Service (CCaaS)**  
Built for Indian SMBs and Mid-Market contact centers. Inspired by NICE CXone Mpower.

![Angular](https://img.shields.io/badge/Angular-19.2-0F0F0F?logo=angular)
![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma)
![Nx](https://img.shields.io/badge/Nx-20-143055?logo=nrwl)
![License](https://img.shields.io/badge/license-UNLICENSED-red)

## Key Highlights

- **Full-stack production architecture**: Domain-Driven Design, Clean Architecture, CQRS, Event-Driven (transactional outbox → RabbitMQ), strong multi-tenancy.
- **Tech**: Angular 19 (standalone, signals, Material + Tailwind), NestJS (guards, WebSockets, OpenAPI), Prisma, PostgreSQL (pgvector ready), Redis, RabbitMQ, Nx monorepo.
- **Enterprise features delivered**:
  - Real JWT authentication + refresh with bcrypt
  - Role-based access control (RBAC) + tenant isolation (AsyncLocalStorage + Prisma middleware)
  - Beautiful responsive Agent Desktop with functional softphone (state machine, controls)
  - Real-time updates via WebSockets (presence, queue stats, interactions)
  - Complete Prisma schema for all 11 core modules
  - Simulation layer for easy local demos (no real carrier needed initially)
  - Docker Compose, multi-stage Dockerfiles, Kubernetes manifests, GitHub Actions CI
- **India-optimized**: IST default, INR, Hinglish-friendly design notes, cost-conscious infrastructure.

## 14 Production Deliverables

1. System architecture (C4 + detailed docs)
2. Complete Prisma schema (`libs/prisma/src/schema.prisma`)
3. Nx monorepo + DDD folder structure
4. Angular frontend (login + protected enterprise desktop)
5. NestJS backend (auth, contact center, realtime gateway)
6. Shared API contracts + full OpenAPI
7. RBAC design + enforcement
8. Event catalog + outbox pattern
9. Docker setup (full local stack)
10. CI/CD pipelines
11. Kubernetes manifests (ready for AKS/EKS)
12. Security checklist
13. Performance strategy
14. Phased development roadmap

## Quick Start (Windows + PowerShell)

### Prerequisites
- Node.js 22+
- Docker Desktop
- Git

### 1. Clone & Install

```powershell
git clone https://github.com/<your-org>/mpower-platform.git
cd mpower-platform
npm install --legacy-peer-deps
```

### 2. Start Infrastructure

```powershell
npm run docker:up
```

This starts PostgreSQL (with pgvector), Redis, and RabbitMQ.

### 3. Database Setup

```powershell
npx prisma generate --schema=libs/prisma/src/schema.prisma
npx prisma migrate dev --schema=libs/prisma/src/schema.prisma --name init
npm run seed:demo
```

Demo accounts created:
- `agent@acme.in` / `Demo@12345` (Agent role)
- `owner@mpower.in` / `Demo@12345` (Platform Owner)

### 4. Run the Apps (two terminals)

**Terminal A – Backend API**
```powershell
npm run start:api
```
→ http://localhost:3000/api/docs (Swagger)

**Terminal B – Frontend (Agent Desktop)**
```powershell
npx ng serve agent-desktop
```
→ http://localhost:4200

### 5. Experience the Platform

1. Open http://localhost:4200
2. Login with `agent@acme.in` / `Demo@12345`
3. You are taken to the protected Agent Desktop
4. Click **SIMULATE INBOUND CALL**
5. Watch the softphone transition through states (RINGING → CONNECTED → HOLD → END)
6. Real backend calls + WebSocket events power the updates

## Architecture at a Glance

- **Frontend**: Lazy-loaded standalone Angular app with Signal-based state, Material + Tailwind dark theme, AG Grid ready, ECharts ready.
- **Backend**: NestJS with global Jwt + Tenant guards, Prisma multi-tenant middleware, CQRS-ready modules, Socket.io gateway.
- **Data & Messaging**: PostgreSQL (authoritative), Redis (presence/cache), RabbitMQ (domain events + jobs via outbox).
- **Multi-tenancy**: Every request carries tenant from JWT. Prisma automatically scopes queries. No data leakage possible.
- **Real-time**: Tenant-scoped WebSocket rooms for sub-second queue/presence/interaction updates.

See `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/RBAC.md`, `docs/SECURITY.md`, and `docs/PERFORMANCE.md` for deep details.

## Project Structure (Key Parts)

```
mpower-platform/
├── apps/
│   ├── agent-desktop/     # Angular SPA (login + desktop)
│   └── api/               # NestJS (auth, cc, ws, etc.)
├── libs/
│   ├── shared/            # Contracts, enums, events, utils (shared FE+BE)
│   └── prisma/            # Single source schema + tenant-aware client
├── docs/                  # Architecture, checklists, roadmap
├── docker-compose.yml
├── k8s/                   # Production Kubernetes manifests
├── .github/workflows/     # CI
└── prisma/                # Migrations (after first migrate)
```

## Production Readiness

- Strict TypeScript + linting
- Global authentication + authorization guards
- Multi-tenancy isolation at DB query level
- Rate limiting, validation, audit logging foundations
- Health/readiness endpoints
- Docker + Kubernetes ready (with resource limits tuned for cost)
- GitHub Actions CI (lint, build, test, Prisma check)

## Next Steps / Roadmap

See `docs/ROADMAP.md` for the full phased plan.

Immediate high-value extensions:
- Real Prisma-backed services for Agents, Queues, Interactions (currently demo-enhanced)
- Expand to full Omnichannel inbox + AI stubs
- Add ECharts analytics dashboard page
- Integrate AG Grid Enterprise (or keep community + TanStack)
- Add more comprehensive tests + e2e (Playwright)
- Real telephony / WhatsApp BSP adapters (the ports are designed for it)

## License

UNLICENSED (proprietary / internal use — adjust as needed for your organization).

---

**Built as a principal-level reference implementation** for a cost-effective, India-first contact center platform that can genuinely compete with global CCaaS vendors on features while being dramatically more affordable.

Questions or want a specific module taken to 100% production (e.g. full WFM, RAG knowledge base, billing integration)? Open an issue or start a discussion.
