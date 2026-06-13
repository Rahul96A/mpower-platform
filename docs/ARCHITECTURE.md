# System Architecture - AetherCC / mPower Platform

See the approved implementation plan (plan.md in session) for the full principal architect vision.

## High Level
- Multi-tenant SaaS (shared DB + strict tenantId + Prisma middleware)
- DDD bounded contexts (11 modules)
- Clean + CQRS + Event-driven (transactional outbox in Postgres → RabbitMQ)
- Angular SPA (SignalStore) + NestJS (modular, WS, REST)

## Key Diagrams (Mermaid)

### C4 Context
```mermaid
C4Context
    title AetherCC Platform Context
    Person(agent, "Agent / Supervisor", "Indian contact center staff")
    Person(admin, "Tenant Admin")
    System(cc, "AetherCC", "Multi-tenant CCaaS")
    System_Ext(whatsapp, "WhatsApp BSP / Meta")
    System_Ext(llm, "Azure OpenAI / OpenAI")
    Rel(agent, cc, "HTTPS + WSS")
    Rel(cc, whatsapp, "Messages")
    Rel(cc, llm, "LLM (summaries, suggestions, RAG)")
```

### Event Flow (simplified)
```
Agent Action (UI)
  -> REST or WS
  -> Application Command Handler (Nest)
  -> Domain change + emit DomainEvent
  -> Prisma tx commits business data + OutboxMessage (atomic)
  -> OutboxRelay (worker) publishes to Rabbit topic
  -> Consumers (analytics projection, AI job enqueue, CRM sync)
  -> High-priority events also pushed directly via WS Gateway to tenant rooms
```

## Technology Justifications
(See full plan)

## Multi-Tenancy Enforcement
- AsyncLocalStorage + Prisma $use middleware (auto tenantId injection)
- Guards on every route + WS connection
- Explicit tests that cross-tenant queries are blocked

## Realtime
- Nest @WebSocketGateway + socket.io
- Rooms: `tenant:${tenantId}`, `agent:${agentId}`, `queue:${queueId}`
- Presence stored in Redis (fast HSET)

For full details (RBAC, event catalog, data flow, scaling) refer to the other docs and the root plan.
