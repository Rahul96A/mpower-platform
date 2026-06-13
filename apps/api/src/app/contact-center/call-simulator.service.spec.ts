import { CallSimulatorService } from './call-simulator.service';
import { PresenceGateway } from './presence.gateway';

describe('CallSimulatorService (demo)', () => {
  it('creates an interaction and broadcasts via gateway', () => {
    const gateway = { broadcastToTenant: jest.fn() } as any;
    const svc = new CallSimulatorService(gateway);
    const int = svc.simulateInbound('acme', 'q1');
    expect(int.id).toBeDefined();
    expect(int.status).toBe('RINGING');
    expect(gateway.broadcastToTenant).toHaveBeenCalled();
  });
});
