import { Model } from 'sequelize-typescript';
import { ProductVariant } from './product-variant.model';
export declare class ProductVariationValue extends Model {
    id: number;
    variation_id: number;
    label: string;
    color: string | null;
    image: string | null;
    sort_order: number;
    variants?: ProductVariant;
    created_at: Date;
    updated_at: Date;
}
