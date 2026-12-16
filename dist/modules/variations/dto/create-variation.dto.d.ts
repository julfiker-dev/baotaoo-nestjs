import { VariationValueDto } from "../../products/dto/product-variation.dto";
import { VariationType } from "../../products/product.constants";
export declare class CreateVariationDto {
    name: string;
    type: VariationType;
    values: VariationValueDto[];
}
