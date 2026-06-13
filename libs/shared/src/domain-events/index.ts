// Domain Events - strongly typed, versioned, used for outbox + realtime + integration
// Every event carries tenantId + correlation info for tracing.

export interface BaseDomainEvent<T = any> {
  eventId: string;
  eventType: string;
  occurredAt: string; // ISO
  tenantId: string;
  correlationId?: string;
  causationId?: string;
  aggregateType: string;
  aggregateId: string;
  payload: T;
}

export interface AgentStatusChangedPayload {
  agentId: string;
  userId: string;
  previousStatus: string;
  newStatus: string;
  reason?: string;
  currentInteractionId?: string;
}

export type AgentStatusChangedEvent = BaseDomainEvent<AgentStatusChangedPayload>;

export interface InteractionRoutedPayload {
  interactionId: string;
  queueId?: string;
  assignedAgentId?: string;
  channel: string;
  waitSeconds?: number;
}

export type InteractionRoutedEvent = BaseDomainEvent<InteractionRoutedPayload>;

export interface InteractionAnsweredPayload {
  interactionId: string;
  agentId: string;
  answeredAt: string;
}

export type InteractionAnsweredEvent = BaseDomainEvent<InteractionAnsweredPayload>;

export interface InteractionEndedPayload {
  interactionId: string;
  endedAt: string;
  durationSeconds: number;
  disposition?: string;
}

export type InteractionEndedEvent = BaseDomainEvent<InteractionEndedPayload>;

export interface SummaryGeneratedPayload {
  interactionId: string;
  type: 'CALL' | 'TICKET';
  summary: string;
  actionItems: string[];
  sentiment?: string;
  model?: string;
  costCents?: number;
}

export type SummaryGeneratedEvent = BaseDomainEvent<SummaryGeneratedPayload>;

// Add the rest of catalog here (MessageReceived, SuggestedReplyGenerated, etc.)
// They are emitted from application layer and stored via Outbox.
