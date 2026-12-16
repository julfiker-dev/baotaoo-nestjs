import type { Role } from '@/common/constants/role.enum';

export type TokenPurpose = 'access' | 'refresh' | 'password_reset';

export interface JwtPayload {
  sub: string;
  role: Role;
  purpose: TokenPurpose;
  /** Login session id (access + refresh tokens) */
  sid?: number;
}

export type AuthUser = Pick<JwtPayload, 'sub' | 'role' | 'sid'>;
