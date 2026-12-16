import { Model } from 'sequelize-typescript';
import { VariationType } from '../product.constants';
import { ProductVariationValue } from './product-variation-value.model';
export declare class ProductVariation extends Model {
    id: number;
    product_id: number;
    name: string;
    type: VariationType;
    is_required: boolean;
    size_chart: string | null;
    sort_order: number;
    values?: ProductVariationValue[];
    created_at: Date;
    updated_at: Date;
}
