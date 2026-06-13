// @mpower-platform/prisma
// Production Prisma client wrapper with tenant isolation middleware (critical for multi-tenancy)
// Usage in services: inject PrismaService and it will auto-scope most queries.

import { PrismaClient } from '@prisma/client';
import { AsyncLocalStorage } from 'async_hooks';

export interface TenantContext {
  tenantId: string;
  userId?: string;
  roles?: string[];
}

export const tenantStorage = new AsyncLocalStorage<TenantContext>();

/**
 * PrismaService - extend and apply middleware for automatic tenant filtering.
 * Every query that touches tenant-scoped models MUST go through this.
 * For platform-owner cross-tenant queries, use $raw or explicit bypass flag.
 */
export class PrismaService extends PrismaClient {
  constructor() {
    super({
      log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
    });

    // Tenant isolation middleware (runs for every query)
    this.$use(async (params, next) => {
      const ctx = tenantStorage.getStore();

      const tenantScopedModels = [
        'Tenant', 'User', 'Membership', 'AuditLog', 'AgentProfile', 'Queue',
        'Interaction', 'Message', 'Contact', 'Case', 'Article', 'AiArtifact',
        'Schedule', 'AdherenceLog', 'OutboxMessage',
      ];

      if (ctx?.tenantId && tenantScopedModels.includes(params.model || '')) {
        // For find/create/update/delete
        if (params.action === 'findMany' || params.action === 'findFirst' || params.action === 'findUnique') {
          if (!params.args) params.args = {};
          params.args.where = {
            ...params.args.where,
            tenantId: ctx.tenantId,
          };
        }

        if (params.action === 'create' || params.action === 'createMany') {
          if (params.args.data) {
            if (Array.isArray(params.args.data)) {
              params.args.data = params.args.data.map((d: any) => ({ ...d, tenantId: ctx.tenantId }));
            } else {
              params.args.data = { ...params.args.data, tenantId: ctx.tenantId };
            }
          }
        }

        if (['update', 'updateMany', 'delete', 'deleteMany'].includes(params.action)) {
          if (!params.args) params.args = {};
          params.args.where = {
            ...params.args.where,
            tenantId: ctx.tenantId,
          };
        }
      }

      return next(params);
    });
  }

  /**
   * Run a callback with a specific tenant context (used by guards/interceptors).
   */
  async withTenant<T>(ctx: TenantContext, fn: () => Promise<T>): Promise<T> {
    return tenantStorage.run(ctx, fn);
  }
}

// Re-export the generated types for convenience
export * from '@prisma/client';
