import { Brand } from "../brands/models/brand.model";
import { Category } from "../categories/models/category.model";
import { Product } from "../products/models/product.model";
export declare enum OptionType {
    BRAND = "brand",
    CATEGORY = "category"
}
export type CategoryOption = {
    label: string;
    value: number;
    children: CategoryOption[];
};
export declare class CommonService {
    private readonly brandModel;
    private readonly categoryModel;
    private readonly productModel;
    constructor(brandModel: typeof Brand, categoryModel: typeof Category, productModel: typeof Product);
    findOptions(type: OptionType): Promise<{
        message: string;
        data: Brand[];
    } | {
        message: string;
        data: CategoryOption[];
    }>;
    relatedProductSearch(search?: string): Promise<{
        message: string;
        data: Product[];
    }>;
}
