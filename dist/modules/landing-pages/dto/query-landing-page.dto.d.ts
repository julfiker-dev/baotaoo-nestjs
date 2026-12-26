import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto";
import { LandingPageStatus } from '../landing-page.constants';
export declare class QueryLandingPageDto extends PaginationQueryDto {
    search?: string;
    status?: LandingPageStatus;
}
