import { Model } from 'sequelize-typescript';
export declare const SETTINGS_ID = 1;
export declare class Setting extends Model {
    id: number;
    inside_dhaka: number;
    outside_dhaka: number;
    company_email: string | null;
    created_at: Date;
    updated_at: Date;
}
