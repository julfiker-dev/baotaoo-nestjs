import type { Role } from "../constants/role.enum";
export type TokenPurpose = 'access' | 'refresh' | 'password_reset';
export interface JwtPayload {
    sub: string;
    role: Role;
    purpose: TokenPurpose;
    sid?: number;
}
export type AuthUser = Pick<JwtPayload, 'sub' | 'role' | 'sid'>;
