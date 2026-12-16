import { Model } from 'sequelize-typescript';
import { Product } from "../../products/models/product.model";
export declare class FlashSaleProduct extends Model {
    id: number;
    product_id: number;
    product?: Product;
    offer_price: number | null;
    offer: number | null;
    created_at: Date;
    updated_at: Date;
}
