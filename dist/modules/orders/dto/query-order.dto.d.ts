import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
import { OrderStatus, OrderType } from '../order.constants';
export declare class QueryOrderDto extends PaginationQueryDto {
    search?: string;
    status?: OrderStatus;
    type?: OrderType;
}
export declare class UpdateOrderStatusDto {
    status: OrderStatus;
    cancel_reason?: string;
}
