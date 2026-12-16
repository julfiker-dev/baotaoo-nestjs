import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
export declare class QueryBrandDto extends PaginationQueryDto {
    search?: string;
    status?: 'all' | 'active' | 'inactive';
}
