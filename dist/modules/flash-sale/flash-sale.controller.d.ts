import { PaginationQueryDto } from "../../common/dto/pagination-query.dto";
import { AddFlashSaleProductDto } from './dto/add-flash-sale-product.dto';
import { UpdateFlashSaleDto } from './dto/update-flash-sale.dto';
import { FlashSaleService } from './flash-sale.service';
export declare class FlashSaleController {
    private readonly flashSaleService;
    constructor(flashSaleService: FlashSaleService);
    findPublic(): Promise<{
        message: string;
        data: any[];
    }>;
    findAdmin(query: PaginationQueryDto): Promise<{
        message: string;
        data: import("./models/flash-sale-product.model").FlashSaleProduct[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findSettings(): Promise<{
        message: string;
        data: import("./models/flash-sale.model").FlashSale | null;
    }>;
    saveSettings(dto: UpdateFlashSaleDto): Promise<{
        message: string;
        data: import("./models/flash-sale.model").FlashSale;
    }>;
    addProduct(dto: AddFlashSaleProductDto): Promise<{
        message: string;
        data: import("./models/flash-sale-product.model").FlashSaleProduct;
    }>;
    removeProduct(productId: number): Promise<{
        message: string;
        data: null;
    }>;
}
