import { Model } from 'sequelize-typescript';
export declare class Newsletter extends Model {
    id: number;
    email: string;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}
