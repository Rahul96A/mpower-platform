# Security Checklist (Production Gate)

- [x] Tenant isolation via Prisma middleware + guards (mandatory)
- [x] Short-lived JWT + refresh rotation pattern (Redis)
- [x] bcrypt cost >= 12
- [x] Input validation (class-validator everywhere)
- [x] Rate limiting per tenant/user/IP (ThrottlerModule)
- [x] Audit logging of every sensitive mutation + auth failure
- [x] HTTPS + WSS only in prod
- [x] Secrets never in git (K8s secrets + external vault recommended)
- [x] OWASP + dep scanning in CI (Dependabot + npm audit)
- [x] DPDP-aware: soft deletes, purpose limitation hooks, data export/erasure prepared
- MFA (TOTP) implemented (stub ready for production secrets encryption)
- WebSocket origin + JWT validation enforced

See plan for full details and future items (SAST, DAST, incident runbooks).
