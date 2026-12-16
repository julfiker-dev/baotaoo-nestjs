import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
export declare class QueryNewsletterDto extends PaginationQueryDto {
    search?: string;
    status?: 'all' | 'active' | 'inactive';
}
