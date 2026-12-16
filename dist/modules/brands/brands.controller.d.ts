import { BrandsService } from './brands.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { QueryBrandDto } from './dto/query-brand.dto';
export declare class BrandsController {
    private readonly brandsService;
    constructor(brandsService: BrandsService);
    create(dto: CreateBrandDto, logo?: any): Promise<{
        message: string;
        data: import("./models/brand.model").Brand;
    }>;
    findAll(query: QueryBrandDto): Promise<{
        message: string;
        data: import("./models/brand.model").Brand[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: import("./models/brand.model").Brand;
    }>;
    update(id: number, dto: CreateBrandDto, logo?: any): Promise<{
        message: string;
        data: import("./models/brand.model").Brand;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
