import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CallSimulatorService } from './call-simulator.service';
import { UpdateAgentStatusDto } from '@mpower-platform/shared';

/**
 * Core Contact Center REST surface.
 * In production these would be protected by JwtAuthGuard + TenantGuard + RbacGuard.
 */
@ApiTags('contact-center')
@Controller('cc')
export class ContactCenterController {
  constructor(private readonly simulator: CallSimulatorService) {}

  @Get('queues')
  getQueues() {
    // Would come from Prisma + Redis stats in real impl
    return [
      { id: 'q1', name: 'Retail Sales - English', waiting: 7, longestWaitSeconds: 48, availableAgents: 4 },
    ];
  }

  @Post('agents/me/status')
  updateMyStatus(@Body() dto: UpdateAgentStatusDto) {
    return { success: true, status: dto.status, updatedAt: new Date().toISOString() };
  }

  /**
   * DEMO ONLY — triggers full event flow (Interaction creation + WS broadcast)
   */
  @Post('demo/simulate-inbound')
  simulateInbound(@Body() body: { tenantId?: string; queueId?: string }) {
    const interaction = this.simulator.simulateInbound(body.tenantId || 'demo', body.queueId);
    return { success: true, interaction };
  }

  @Post('interactions/:id/answer')
  answer(@Param('id') id: string) {
    return this.simulator.answer(id);
  }

  @Post('interactions/:id/end')
  end(@Param('id') id: string) {
    return this.simulator.end(id);
  }
}
