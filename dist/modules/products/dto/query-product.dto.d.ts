import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
import { SectionStatus } from '../product.constants';
import { QueryBrandDto } from "../../brands/dto/query-brand.dto";
export declare class QueryProductDto extends PaginationQueryDto {
    search?: string;
    category?: number;
    brand?: number;
    min_price?: number;
    max_price?: number;
    section_status?: SectionStatus;
}
export declare class QueryProductAdminDto extends QueryBrandDto {
    section_status?: SectionStatus;
}
