# Performance Strategy

**Frontend**
- Lazy routes + standalone components
- AG-Grid server-side row model + virtual scroll
- Signals + OnPush
- ECharts canvas renderer + debounced updates
- Bundle budgets enforced

**Backend**
- Prisma connection pool + pgBouncer in prod
- Redis for presence, queue stats, hot tenant config, contact cache
- Outbox relay with batching + backoff
- WS rooms (no global broadcast)
- AI jobs: circuit breaker + small model first + per-tenant budget

**DB**
- Critical composite indexes on Interaction (tenant + status + time)
- Full-text on knowledge articles
- Future: time-based partitioning on interactions/messages

**Load**
Target: 500 concurrent agents, <150ms p95 for presence/queue updates.

Use k6 for scripted load tests in future.
