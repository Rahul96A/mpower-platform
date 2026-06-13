# Database Schema & Strategy

**Primary Source of Truth**: `libs/prisma/src/schema.prisma`

The schema is complete for all 11 modules:
- Tenant, User, Membership, AuditLog, OutboxMessage
- AgentProfile, Queue, QueueMembership, Skill, RoutingRule, Interaction, Message
- Contact, Account, Case, Activity
- Article, Category (with pgvector comment for future RAG)
- Schedule, AdherenceLog
- AiArtifact

## Multi-Tenancy
- Every table (except a few platform-global) has `tenantId`
- Prisma middleware enforces `WHERE tenantId = current` for all operations
- Outbox + Audit always carry tenant context
- Future: enable Postgres RLS with tenant-specific DB users for defense in depth

## Important Indexes (already in schema)
- (tenantId, status, startedAt) on Interaction
- Full text on Article
- Many others

## Migrations
Use standard Prisma:
```
npm run prisma:migrate
```

## Seeding
`npm run seed:demo` creates 2 tenants + users + agents + queues + sample interactions.

## Vector / AI
`embedding` field is commented. When ready:
1. Enable `vector` extension
2. Use separate embeddings table or raw `$queryRaw`
3. Store OpenAI `text-embedding-3-small` (1536) vectors

See full schema in libs/prisma for exact models.
