import { Model } from 'sequelize-typescript';
import { User } from "../../users/models/user.model";
import { OrderStatus, OrderType } from '../order.constants';
export declare class Order extends Model {
    id: number;
    get order_no(): string;
    user_id: number | null;
    user?: User;
    type: OrderType;
    subtotal: number;
    delivery_charge: number;
    total: number;
    status: OrderStatus;
    billing?: any;
    payments?: any;
    items?: any;
    histories?: any;
    created_at: Date;
    updated_at: Date;
}
