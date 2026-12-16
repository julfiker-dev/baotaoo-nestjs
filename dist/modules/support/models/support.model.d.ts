import { Model } from 'sequelize-typescript';
import { User } from "../../users/models/user.model";
export declare const SUPPORT_STATUS: readonly ["pending", "replied"];
export type SupportStatus = (typeof SUPPORT_STATUS)[number];
export declare class Support extends Model {
    id: number;
    user_id: number | null;
    user?: User;
    name: string | null;
    email: string | null;
    phone: string | null;
    title: string;
    note: string;
    status: SupportStatus;
    reply: string | null;
    replied_at: Date | null;
    created_at: Date;
    updated_at: Date;
}
