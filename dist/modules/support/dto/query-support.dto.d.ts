import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
import { type SupportStatus } from '../models/support.model';
export declare class QuerySupportDto extends PaginationQueryDto {
    search?: string;
    status?: SupportStatus;
}
