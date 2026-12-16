import { Sequelize } from 'sequelize-typescript';
import type { ServiceResponse } from "../../common/interfaces/api-response.interface";
import { Category } from "../categories/models/category.model";
import { FlashSaleService } from "../flash-sale/flash-sale.service";
import { StorageService } from "../../shared/storage/storage.service";
import type { CreateProductDto } from './dto/create-product.dto';
import type { QueryProductAdminDto, QueryProductDto } from './dto/query-product.dto';
import type { UpdateProductDto } from './dto/update-product.dto';
import type { UpdateSectionStatusDto } from './dto/update-section-status.dto';
import { Product } from './models/product.model';
import { ProductImage } from './models/product-image.model';
import { ProductVariant } from './models/product-variant.model';
import { ProductVariation } from './models/product-variation.model';
import { ProductVariationValue } from './models/product-variation-value.model';
type UploadedFile = any;
export declare class ProductsService {
    private readonly productModel;
    private readonly imageModel;
    private readonly variationModel;
    private readonly valueModel;
    private readonly variantModel;
    private readonly categoryModel;
    private readonly sequelize;
    private readonly storageService;
    private readonly flashSaleService;
    constructor(productModel: typeof Product, imageModel: typeof ProductImage, variationModel: typeof ProductVariation, valueModel: typeof ProductVariationValue, variantModel: typeof ProductVariant, categoryModel: typeof Category, sequelize: Sequelize, storageService: StorageService, flashSaleService: FlashSaleService);
    create(dto: CreateProductDto, userId: string, files?: UploadedFile[]): Promise<ServiceResponse<Product>>;
    findAllPublic(query: QueryProductDto): Promise<{
        message: string;
        data: Product[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOnePublic(idOrSlug: string): Promise<{
        message: string;
        data: any;
    }>;
    findAllAdmin(query: QueryProductAdminDto): Promise<{
        message: string;
        data: Product[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOneAdmin(idOrSlug: string): Promise<{
        message: string;
        data: Product;
    }>;
    update(id: number, dto: UpdateProductDto, files?: UploadedFile[]): Promise<{
        message: string;
        data: Product;
    }>;
    private updatedFields;
    private updateGallery;
    private variationFiles;
    updateSectionStatus(id: number, dto: UpdateSectionStatusDto): Promise<{
        message: string;
        data: Product;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
    private uploadFiles;
    private removeFiles;
    private saveVariations;
    private collectImageUrls;
    private idOrSlugWhere;
    private buildWhere;
    private categoryWithChildren;
    private listOptions;
}
export {};
