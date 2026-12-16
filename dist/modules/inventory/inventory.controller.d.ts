import { AdjustStockDto } from './dto/adjust-stock.dto';
import { InventoryFilterDto, QueryInventoryDto } from './dto/query-inventory.dto';
import { InventoryService } from './inventory.service';
export declare class InventoryController {
    private readonly inventoryService;
    constructor(inventoryService: InventoryService);
    findAll(query: QueryInventoryDto): Promise<{
        message: string;
        data: import("../products/models/product.model").Product[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    summary(query: InventoryFilterDto): Promise<{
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
        data: import("../products/models/product.model").Product | import("../products/models/product-variant.model").ProductVariant;
    }>;
    adjustVariant(id: number, dto: AdjustStockDto): Promise<{
        message: string;
        data: import("../products/models/product.model").Product | import("../products/models/product-variant.model").ProductVariant;
    }>;
}
