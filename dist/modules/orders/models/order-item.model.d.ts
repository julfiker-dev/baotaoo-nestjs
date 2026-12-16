import { Model } from 'sequelize-typescript';
import { Product } from "../../products/models/product.model";
export declare class OrderItem extends Model {
    id: number;
    order_id: number;
    order?: any;
    product_id: number | null;
    product?: Product;
    value_ids: string;
    quantity: number;
    name: string;
    slug: string | null;
    image: string | null;
    options: string;
    price: number;
    flash_offer: number | null;
    created_at: Date;
}
