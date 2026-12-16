import { Model } from 'sequelize-typescript';
import { StockStatus } from '../product.constants';
export declare class ProductVariant extends Model {
    id: number;
    product_id: number;
    variation_value_id: number;
    purchase_price: number | null;
    selling_price: number | null;
    offer: number | null;
    offer_price: number | null;
    stock: number | null;
    stock_status: StockStatus | null;
    image: string | null;
    default_price: boolean;
    created_at: Date;
    updated_at: Date;
}
