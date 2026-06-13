// Production-grade auth contracts

import { Role } from '../enums';

export interface LoginRequest {
  email: string;
  password: string;
  mfaToken?: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    fullName: string;
    avatarUrl?: string;
  };
  tenant: {
    id: string;
    name: string;
    slug: string;
    plan: string;
  };
  roles: Role[];
}

export interface RefreshResponse {
  accessToken: string;
  refreshToken?: string;
}

export interface MeResponse {
  user: any;
  tenant: any;
  roles: Role[];
  permissions: string[];
}
