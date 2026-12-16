import { Model } from 'sequelize-typescript';
import { User } from "../../users/models/user.model";
import { OrderStatus } from '../order.constants';
export declare class OrderStatusHistory extends Model {
    id: number;
    order_id: number;
    order?: any;
    status: OrderStatus;
    note: string | null;
    changed_by: number | null;
    changer?: User;
    created_at: Date;
}
