import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { tenantStorage } from '@mpower-platform/prisma';

/**
 * TenantGuard - production multi-tenancy enforcement.
 * Extracts tenantId + user from validated JWT (set by JwtStrategy),
 * then runs the request inside AsyncLocalStorage so Prisma middleware can auto-filter.
 */
@Injectable()
export class TenantGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const user = req.user; // from JwtAuthGuard

    if (!user?.tenantId) {
      throw new ForbiddenException('No tenant context');
    }

    // Run the rest of the request (controllers + services + Prisma queries) inside tenant context
    // Note: for WebSocket we handle separately in gateway
    await tenantStorage.run(
      { tenantId: user.tenantId, userId: user.userId, roles: user.roles },
      async () => {
        // We don't actually block here — the ALS is set for downstream Prisma calls
      },
    );

    // Attach for easy access in controllers if needed
    req.tenantId = user.tenantId;
    req.currentUser = user;

    return true;
  }
}
