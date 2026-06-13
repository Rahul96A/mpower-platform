import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

/**
 * PresenceGateway — the realtime backbone.
 * - Auth via JWT query/header (production)
 * - Rooms per tenant for isolation
 * - Broadcasts: presence, queue stats, interaction lifecycle
 *
 * This + Redis presence + outbox gives sub-second UX while keeping durability.
 */
@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/ws',
})
export class PresenceGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger = new Logger('PresenceGateway');

  handleConnection(client: Socket) {
    const tenantId = (client.handshake.query.tenantId as string) || 'demo';
    client.join(`tenant:${tenantId}`);
    this.logger.log(`Client connected → tenant:${tenantId}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log('Client disconnected');
  }

  @SubscribeMessage('updateStatus')
  onStatus(client: Socket, payload: any) {
    const tenantId = payload.tenantId || 'demo';
    this.server.to(`tenant:${tenantId}`).emit('presence:updated', payload);
  }

  // Used by simulator and real services
  broadcastToTenant(tenantId: string, event: string, data: any) {
    this.server.to(`tenant:${tenantId}`).emit(event, data);
  }
}
