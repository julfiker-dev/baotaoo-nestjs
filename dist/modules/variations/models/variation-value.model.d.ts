import { Model } from 'sequelize-typescript';
export declare class VariationValue extends Model {
    id: number;
    variation_id: number;
    label: string;
    color: string | null;
    image: string | null;
    sort_order: number;
    created_at: Date;
    updated_at: Date;
}
