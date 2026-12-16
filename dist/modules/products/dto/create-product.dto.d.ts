import { StockStatus } from '../product.constants';
import { VariationDto } from './product-variation.dto';
export declare class CreateProductDto {
    name: string;
    short_description?: string;
    description?: string;
    category_ids: number[];
    related_product_ids?: number[];
    brand_id?: number | null;
    purchase_price: number;
    selling_price: number;
    offer?: number | null;
    stock?: number;
    stock_status?: StockStatus;
    is_active?: boolean;
    variations?: VariationDto[];
    images?: unknown;
}
