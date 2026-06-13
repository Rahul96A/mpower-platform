// API Contracts / DTOs / Response shapes (shared between Angular and NestJS)
// Keep these lean. Use for validation + typing.

import {
  AgentStatus,
  ChannelType,
  Direction,
  InteractionStatus,
  PlanType,
  Role,
  Sentiment,
  TenantStatus,
} from '../enums';

export interface JwtPayload {
  sub: string; // userId
  tenantId: string;
  email: string;
  roles: Role[];
  // permissions snapshot or computed on backend
  iat?: number;
  exp?: number;
}

export interface LoginRequest {
  email: string;
  password: string;
  mfaToken?: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserSummary;
  tenant: TenantSummary;
}

export interface UserSummary {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  roles: Role[]; // effective for current tenant
}

export interface TenantSummary {
  id: string;
  name: string;
  slug: string;
  plan: PlanType;
  status: TenantStatus;
  timezone: string;
}

export interface AgentPresence {
  agentId: string;
  userId: string;
  displayName: string;
  status: AgentStatus;
  statusReason?: string;
  lastStatusAt: string; // ISO
  currentInteractionId?: string;
}

export interface QueueStats {
  queueId: string;
  name: string;
  waiting: number;
  longestWaitSeconds: number;
  availableAgents: number;
  activeAgents: number;
}

export interface InteractionDto {
  id: string;
  tenantId: string;
  channel: ChannelType;
  direction: Direction;
  status: InteractionStatus;
  queueId?: string;
  assignedAgentId?: string;
  contactId?: string;
  subject?: string;
  startedAt: string;
  answeredAt?: string;
  endedAt?: string;
  durationSeconds?: number;
  waitSeconds?: number;
  metadata?: Record<string, any>;
  sentiment?: Sentiment;
}

export interface CreateInteractionDto {
  channel: ChannelType;
  direction?: Direction;
  queueId?: string;
  contactId?: string;
  metadata?: Record<string, any>;
}

export interface UpdateAgentStatusDto {
  status: AgentStatus;
  reason?: string;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

// Add more contracts as features are implemented (MessageDto, SummaryDto, etc.)
