import { QueryDashboardDto } from './dto/query-dashboard.dto';
import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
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
            order_status: Record<import("../orders/order.constants").OrderStatus, number>;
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
        data: import("../orders/models/order.model").Order[];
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
}
