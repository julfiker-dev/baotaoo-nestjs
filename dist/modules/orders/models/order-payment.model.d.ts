import { Model } from 'sequelize-typescript';
import { PaymentMethod, PaymentStatus } from '../order.constants';
export declare class OrderPayment extends Model {
    id: number;
    order_id: number;
    order?: any;
    method: PaymentMethod;
    amount: number;
    status: PaymentStatus;
    transaction_id: string | null;
    paid_at: Date | null;
    created_at: Date;
    updated_at: Date;
}
