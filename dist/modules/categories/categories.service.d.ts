import { StorageService } from "../../shared/storage/storage.service";
import type { CreateCategoryDto } from './dto/create-category.dto';
import type { QueryCategoryDto } from './dto/query-category.dto';
import { Category } from './models/category.model';
export declare class CategoriesService {
    private readonly categoryModel;
    private readonly storageService;
    constructor(categoryModel: typeof Category, storageService: StorageService);
    create(dto: CreateCategoryDto, image?: any): Promise<{
        message: string;
        data: Category;
    }>;
    findAll(query: QueryCategoryDto): Promise<{
        message: string;
        data: any[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: Category;
    }>;
    update(id: number, dto: CreateCategoryDto, image?: any): Promise<{
        message: string;
        data: Category;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
