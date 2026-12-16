import { Model } from 'sequelize-typescript';
import { VariationType } from "../../products/product.constants";
import { VariationValue } from './variation-value.model';
export declare class Variation extends Model {
    id: number;
    name: string;
    type: VariationType;
    values?: VariationValue[];
    created_at: Date;
    updated_at: Date;
}
