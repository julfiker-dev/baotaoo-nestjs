import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { QueryCategoryDto } from './dto/query-category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    create(dto: CreateCategoryDto, image?: any): Promise<{
        message: string;
        data: import("./models/category.model").Category;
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
        data: import("./models/category.model").Category;
    }>;
    update(id: number, dto: CreateCategoryDto, image?: any): Promise<{
        message: string;
        data: import("./models/category.model").Category;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
