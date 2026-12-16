import type { AuthUser } from "../../common/interfaces/jwt-payload.interface";
import { CreateGuestOrderDto, CreateOrderDto } from './dto/create-order.dto';
import { QueryOrderDto, UpdateOrderStatusDto } from './dto/query-order.dto';
import { OrdersService } from './orders.service';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(userId: string, dto: CreateOrderDto): Promise<{
        message: string;
        data: import("./models/order.model").Order;
    }>;
    findAll(user: AuthUser, query: QueryOrderDto): Promise<{
        message: string;
        data: import("./models/order.model").Order[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    createGuest(dto: CreateGuestOrderDto): Promise<{
        message: string;
        data: import("./models/order.model").Order;
    }>;
    updateStatus(id: number, adminId: string, dto: UpdateOrderStatusDto): Promise<{
        message: string;
        data: import("./models/order.model").Order;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
    findOne(user: AuthUser, id: number): Promise<{
        message: string;
        data: import("./models/order.model").Order;
    }>;
}
