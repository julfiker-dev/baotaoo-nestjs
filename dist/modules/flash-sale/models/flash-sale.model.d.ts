import { Model } from 'sequelize-typescript';
export declare class FlashSale extends Model {
    id: number;
    start_at: Date;
    end_at: Date;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}
