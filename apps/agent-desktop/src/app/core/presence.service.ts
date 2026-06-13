import { Injectable, signal } from '@angular/core';
import { AgentStatus } from '@mpower-platform/shared';

/**
 * PresenceService (stub)
 * In real implementation this will connect to Nest WS gateway,
 * subscribe to tenant-scoped rooms, and maintain SignalStore of presence.
 * Uses Redis on backend for authoritative state.
 */
@Injectable({ providedIn: 'root' })
export class PresenceService {
  private _team = signal([
    { agentId: 'a1', userId: 'u1', displayName: 'Rahul Verma', status: 'AVAILABLE' as AgentStatus },
    { agentId: 'a2', userId: 'u2', displayName: 'Ananya Rao', status: 'BUSY' as AgentStatus },
    { agentId: 'a3', userId: 'u3', displayName: 'Siddharth K', status: 'AVAILABLE' as AgentStatus },
  ]);

  getTeamPresence = this._team.asReadonly();

  // Future: connectWebSocket(), updateMyStatus(), etc.
}
