import { Order } from "../orders/models/order.model";
import { OrderItem } from "../orders/models/order-item.model";
import { OrderStatus } from "../orders/order.constants";
import { Product } from "../products/models/product.model";
import { User } from "../users/models/user.model";
import type { QueryDashboardDto } from './dto/query-dashboard.dto';
export declare class DashboardService {
    private readonly orderModel;
    private readonly itemModel;
    private readonly productModel;
    private readonly userModel;
    constructor(orderModel: typeof Order, itemModel: typeof OrderItem, productModel: typeof Product, userModel: typeof User);
    stats(query: QueryDashboardDto): Promise<{
        message: string;
        data: {
            from: string;
            to: string;
            total_revenue: number;
            total_profit: number;
            total_orders: number;
            total_customers: number;
            active_products: number;
            order_status: Record<OrderStatus, number>;
            orders_trend: {
                date: string;
                orders: number;
            }[];
            chart: {
                sales: number;
                profit: number;
                date: string;
            }[];
        };
    }>;
    recentOrders(): Promise<{
        message: string;
        data: Order[];
    }>;
    topProducts(query: QueryDashboardDto): Promise<{
        message: string;
        data: {
            revenue: number;
            profit: number;
            product_id: number | null;
            name: string;
            image: string | null;
            sold: number;
        }[];
    }>;
    private soldItems;
}
