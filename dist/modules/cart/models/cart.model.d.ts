import { Model } from 'sequelize-typescript';
import { Product } from "../../products/models/product.model";
import { User } from "../../users/models/user.model";
export declare class Cart extends Model {
    id: number;
    user_id: number;
    user?: User;
    product_id: number;
    product?: Product;
    value_ids: string;
    quantity: number;
    created_at: Date;
    updated_at: Date;
}
