import { StockStatus, VariationType } from '../product.constants';
export declare class VariantDto {
    default_price?: boolean;
    purchase_price?: number | null;
    selling_price?: number | null;
    offer?: number | null;
    stock?: number;
    stock_status?: StockStatus;
    image?: string;
}
export declare class VariationValueDto {
    label: string;
    color?: string;
    image?: string;
    variants?: VariantDto;
}
export declare class VariationDto {
    name: string;
    type: VariationType;
    is_required?: boolean;
    values: VariationValueDto[];
    size_chart?: string;
}
