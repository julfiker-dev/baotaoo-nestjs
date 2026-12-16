import { Sequelize } from 'sequelize-typescript';
import { ProductVariant } from "../products/models/product-variant.model";
import { Product } from "../products/models/product.model";
import type { AdjustStockDto } from './dto/adjust-stock.dto';
import type { InventoryFilterDto, QueryInventoryDto } from './dto/query-inventory.dto';
export declare class InventoryService {
    private readonly productModel;
    private readonly variantModel;
    private readonly sequelize;
    constructor(productModel: typeof Product, variantModel: typeof ProductVariant, sequelize: Sequelize);
    findAll({ page, limit, search, low_limit, level }: QueryInventoryDto): Promise<{
        message: string;
        data: Product[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    summary({ search, low_limit }: InventoryFilterDto): Promise<{
        message: string;
        data: {
            total: number;
            out_of_stock: number;
            low_stock: number;
            in_stock: number;
            low_stock_variants: number;
        };
    }>;
    adjustProduct(id: number, dto: AdjustStockDto): Promise<{
        message: string;
        data: Product | ProductVariant;
    }>;
    adjustVariant(id: number, dto: AdjustStockDto): Promise<{
        message: string;
        data: Product | ProductVariant;
    }>;
}
