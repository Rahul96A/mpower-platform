# RBAC Design

## Roles
PLATFORM_OWNER (cross tenant)
TENANT_OWNER / TENANT_ADMIN
SUPERVISOR
AGENT
VIEWER

## Permission Examples
- interaction:answer, interaction:transfer, interaction:view_all
- agent:manage_own_status, agent:view_all_status
- queue:manage, analytics:export, ai:trigger_summary, tenant:manage_users

## Implementation
- JWT carries roles for the current tenant
- RbacGuard + @RequirePermission() decorator
- Optional: CASL Ability for complex dynamic rules
- All mutations audited

See the approved plan for full matrix and code patterns.
