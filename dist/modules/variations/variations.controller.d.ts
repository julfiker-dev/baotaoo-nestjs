import { CreateVariationDto } from './dto/create-variation.dto';
import { QueryVariationDto } from './dto/query-variation.dto';
import { VariationsService } from './variations.service';
export declare class VariationsController {
    private readonly variationsService;
    constructor(variationsService: VariationsService);
    create(dto: CreateVariationDto, files?: any[]): Promise<{
        message: string;
        data: import("./models/variation.model").Variation;
    }>;
    findAll(query: QueryVariationDto): Promise<{
        message: string;
        data: import("./models/variation.model").Variation[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(id: number): Promise<{
        message: string;
        data: import("./models/variation.model").Variation;
    }>;
    update(id: number, dto: CreateVariationDto, files?: any[]): Promise<{
        message: string;
        data: import("./models/variation.model").Variation;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
