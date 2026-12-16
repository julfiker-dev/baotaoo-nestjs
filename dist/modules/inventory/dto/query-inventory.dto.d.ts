import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
import { StockLevel } from '../inventory.constants';
export declare class InventoryFilterDto {
    search?: string;
    low_limit: number;
}
declare const QueryInventoryDto_base: import("@nestjs/common").Type<PaginationQueryDto & InventoryFilterDto>;
export declare class QueryInventoryDto extends QueryInventoryDto_base {
    level: StockLevel;
}
export {};
