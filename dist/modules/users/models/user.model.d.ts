import { Model } from 'sequelize-typescript';
import { Role } from "../../../common/constants/role.enum";
export declare const USER_SECRET_FIELDS: readonly ["password", "otp", "otp_expires_at"];
export declare class User extends Model {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    password: string;
    avatar: string | null;
    role: Role;
    is_active: boolean;
    otp: string | null;
    otp_expires_at: Date | null;
    is_phone_verified: boolean;
    is_email_verified: boolean;
    block_reason: string | null;
    address?: string | null;
    created_at: Date;
    updated_at: Date;
    deleted_at: Date | null;
}
