import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { HealthController } from './health/health.controller';
import { ContactCenterModule } from './contact-center/contact-center.module';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from '@mpower-platform/prisma';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { TenantGuard } from './common/tenant.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60, limit: 120 }]),
    AuthModule,
    ContactCenterModule,
  ],
  controllers: [AppController, HealthController],
  providers: [
    PrismaService,
    { provide: APP_GUARD, useClass: JwtAuthGuard }, // Global JWT protection (public endpoints can use @Public())
    { provide: APP_GUARD, useClass: TenantGuard },   // Enforce tenant context from JWT
  ],
})
export class AppModule {}
