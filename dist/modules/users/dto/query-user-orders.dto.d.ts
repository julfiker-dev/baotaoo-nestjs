import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
import { OrderStatus } from "../../orders/order.constants";
export declare class QueryUserOrdersDto extends PaginationQueryDto {
    search?: string;
    status?: OrderStatus;
}
