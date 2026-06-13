import { Module } from '@nestjs/common';
import { ContactCenterController } from './contact-center.controller';
import { CallSimulatorService } from './call-simulator.service';
import { PresenceGateway } from './presence.gateway';
import { PrismaService } from '@mpower-platform/prisma';

@Module({
  controllers: [ContactCenterController],
  providers: [CallSimulatorService, PresenceGateway, PrismaService],
  exports: [CallSimulatorService],
})
export class ContactCenterModule {}
