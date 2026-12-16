import { StorageService } from "../../shared/storage/storage.service";
import type { CreateBrandDto } from './dto/create-brand.dto';
import type { QueryBrandDto } from './dto/query-brand.dto';
import { Brand } from './models/brand.model';
export declare class BrandsService {
    private readonly brandModel;
    private readonly storageService;
    constructor(brandModel: typeof Brand, storageService: StorageService);
    create(dto: CreateBrandDto, logo?: any): Promise<{
        message: string;
        data: Brand;
    }>;
    findAll(query: QueryBrandDto): Promise<{
        message: string;
        data: Brand[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: Brand;
    }>;
    update(id: number, dto: CreateBrandDto, logo?: any): Promise<{
        message: string;
        data: Brand;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
