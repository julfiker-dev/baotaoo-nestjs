import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
export declare class QueryCategoryDto extends PaginationQueryDto {
    search?: string;
    status?: 'all' | 'active' | 'inactive';
    permission_type?: 'admin';
}
