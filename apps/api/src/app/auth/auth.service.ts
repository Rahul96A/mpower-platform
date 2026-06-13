import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '@mpower-platform/prisma';
import { LoginRequest, LoginResponse } from '@mpower-platform/shared/contracts/auth.contracts';
import { Role } from '@mpower-platform/shared';

/**
 * Production-grade AuthService.
 * - Validates credentials against Prisma (seeded demo users)
 * - Issues short-lived JWT containing tenantId + roles (from Membership)
 * - Refresh token stub (in real: store opaque refresh in Redis with rotation + reuse detection)
 */
@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async login(dto: LoginRequest): Promise<LoginResponse> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: { memberships: { include: { tenant: true } } },
    });

    if (!user || !user.passwordHash || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // For production demo: use first membership. In real multi-tenant login you may ask for tenant slug first.
    const membership = user.memberships[0];
    if (!membership) {
      throw new UnauthorizedException('User has no tenant membership');
    }

    const roles = membership.roles as Role[];

    const payload = {
      sub: user.id,
      tenantId: membership.tenantId,
      email: user.email,
      roles,
    };

    const accessToken = this.jwt.sign(payload);
    const refreshToken = this.jwt.sign({ sub: user.id, type: 'refresh' }, { expiresIn: '7d' });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        avatarUrl: user.avatarUrl || undefined,
      },
      tenant: {
        id: membership.tenantId,
        name: membership.tenant.name,
        slug: membership.tenant.slug,
        plan: membership.tenant.plan,
      },
      roles,
    };
  }

  async validateUser(payload: any) {
    // Used by JwtStrategy
    return {
      userId: payload.sub,
      tenantId: payload.tenantId,
      email: payload.email,
      roles: payload.roles as Role[],
    };
  }

  // Stub for refresh - in full production rotate + validate against Redis allowlist
  async refresh(token: string) {
    try {
      const decoded = this.jwt.verify(token);
      if (decoded.type !== 'refresh') throw new Error();
      // Re-issue access (and optionally new refresh)
      const user = await this.prisma.user.findUnique({ where: { id: decoded.sub } });
      if (!user) throw new UnauthorizedException();
      const membership = (await this.prisma.membership.findFirst({ where: { userId: user.id } }))!;
      const payload = { sub: user.id, tenantId: membership.tenantId, email: user.email, roles: membership.roles };
      return { accessToken: this.jwt.sign(payload) };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }
}
