import { Model } from 'sequelize-typescript';
export declare class Brand extends Model {
    id: number;
    name: string;
    slug?: string;
    logo?: string | null;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}
