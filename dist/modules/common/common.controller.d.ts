import { CommonService, OptionType } from './common.service';
export declare class CommonController {
    private readonly commonService;
    constructor(commonService: CommonService);
    relatedProductSearch(search?: string): Promise<{
        message: string;
        data: import("../products/models/product.model").Product[];
    }>;
    findOptions(type: OptionType): Promise<{
        message: string;
        data: import("../brands/models/brand.model").Brand[];
    } | {
        message: string;
        data: import("./common.service").CategoryOption[];
    }>;
}
