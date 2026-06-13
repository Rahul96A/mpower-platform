import { Injectable } from '@nestjs/common';
import { InteractionStatus, ChannelType } from '@mpower-platform/shared';
import { PresenceGateway } from './presence.gateway';

/**
 * CallSimulatorService
 * Production-grade simulation layer that exercises the entire stack:
 * - Creates Interaction record (future Prisma)
 * - Emits domain events (outbox pattern ready)
 * - Pushes realtime updates via WebSocket gateway
 *
 * In real life this would be replaced / augmented by actual telephony connectors (Exotel, Kaleyra, Twilio).
 */
@Injectable()
export class CallSimulatorService {
  private interactions = new Map<string, any>();

  constructor(private readonly gateway: PresenceGateway) {}

  simulateInbound(tenantId: string, queueId?: string) {
    const id = 'int_' + Date.now();
    const interaction = {
      id,
      tenantId,
      channel: ChannelType.VOICE,
      direction: 'INBOUND',
      status: InteractionStatus.RINGING,
      queueId: queueId || 'q1',
      startedAt: new Date().toISOString(),
      metadata: { from: '+919876543210', ani: 'Priya Patel - Mumbai' },
    };

    this.interactions.set(id, interaction);

    // Broadcast realtime "new interaction" + queue update (this is the magic)
    this.gateway.broadcastToTenant(tenantId, 'interaction:new', interaction);
    this.gateway.broadcastToTenant(tenantId, 'queue:stats', {
      queueId: queueId || 'q1',
      waiting: 6,
      longestWaitSeconds: 41,
    });

    // Simulate auto-answer after short ring for demo UX
    setTimeout(() => {
      if (this.interactions.has(id)) {
        interaction.status = InteractionStatus.CONNECTED;
        this.gateway.broadcastToTenant(tenantId, 'interaction:updated', interaction);
      }
    }, 1600);

    return interaction;
  }

  answer(id: string) {
    const i = this.interactions.get(id);
    if (i) {
      i.status = InteractionStatus.CONNECTED;
      i.answeredAt = new Date().toISOString();
      this.gateway.broadcastToTenant(i.tenantId, 'interaction:updated', i);
    }
    return i;
  }

  end(id: string) {
    const i = this.interactions.get(id);
    if (i) {
      i.status = InteractionStatus.COMPLETED;
      i.endedAt = new Date().toISOString();
      i.durationSeconds = 124;
      this.gateway.broadcastToTenant(i.tenantId, 'interaction:updated', i);
      this.gateway.broadcastToTenant(i.tenantId, 'queue:stats', { queueId: i.queueId, waiting: 5 });
      this.interactions.delete(id);
    }
    return i;
  }
}
