import { Model } from 'sequelize-typescript';
export declare class ProductImage extends Model {
    id: number;
    product_id: number;
    url: string;
    sort_order: number;
    created_at: Date;
    updated_at: Date;
}
