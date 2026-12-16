import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductAdminDto, QueryProductDto } from './dto/query-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateSectionStatusDto } from './dto/update-section-status.dto';
import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(dto: CreateProductDto, userId: string, files?: any[]): Promise<import("../../common/interfaces/api-response.interface").ServiceResponse<import("./models/product.model").Product>>;
    findAllAdmin(query: QueryProductAdminDto): Promise<{
        message: string;
        data: import("./models/product.model").Product[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOneAdmin(idOrSlug: string): Promise<{
        message: string;
        data: import("./models/product.model").Product;
    }>;
    update(id: number, dto: UpdateProductDto, files?: any[]): Promise<{
        message: string;
        data: import("./models/product.model").Product;
    }>;
    updateSectionStatus(id: number, dto: UpdateSectionStatusDto): Promise<{
        message: string;
        data: import("./models/product.model").Product;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
    findAll(query: QueryProductDto): Promise<{
        message: string;
        data: import("./models/product.model").Product[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(idOrSlug: string): Promise<{
        message: string;
        data: any;
    }>;
}
