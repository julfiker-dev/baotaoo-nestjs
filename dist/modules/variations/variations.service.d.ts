import { Sequelize } from 'sequelize-typescript';
import { StorageService } from "../../shared/storage/storage.service";
import type { CreateVariationDto } from './dto/create-variation.dto';
import type { QueryVariationDto } from './dto/query-variation.dto';
import { Variation } from './models/variation.model';
import { VariationValue } from './models/variation-value.model';
type UploadedFile = any;
export declare class VariationsService {
    private readonly variationModel;
    private readonly valueModel;
    private readonly sequelize;
    private readonly storageService;
    constructor(variationModel: typeof Variation, valueModel: typeof VariationValue, sequelize: Sequelize, storageService: StorageService);
    create(dto: CreateVariationDto, files?: UploadedFile[]): Promise<{
        message: string;
        data: Variation;
    }>;
    findAll(query: QueryVariationDto): Promise<{
        message: string;
        data: Variation[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(id: number): Promise<{
        message: string;
        data: Variation;
    }>;
    update(id: number, dto: CreateVariationDto, files?: UploadedFile[]): Promise<{
        message: string;
        data: Variation;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
    private ensureUniqueName;
    private validateValues;
    private toValueRows;
    private uploadFiles;
    private removeFiles;
}
export {};
