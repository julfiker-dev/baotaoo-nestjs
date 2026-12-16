import { Model } from 'sequelize-typescript';
export declare class OrderBilling extends Model {
    id: number;
    order_id: number;
    order?: any;
    name: string;
    phone: string;
    email: string;
    address: string;
    division: string;
    district: string;
    thana: string;
    note: string | null;
    created_at: Date;
    updated_at: Date;
}
