import { StorageService } from "../../shared/storage/storage.service";
import type { CreateBannerDto, UpdateBannerDto } from './dto/create-banner.dto';
import { Banner } from './models/banner.model';
export declare class BannersService {
    private readonly bannerModel;
    private readonly storageService;
    constructor(bannerModel: typeof Banner, storageService: StorageService);
    create(dto: CreateBannerDto, image?: any): Promise<{
        message: string;
        data: Banner;
    }>;
    findAllPublic(): Promise<{
        message: string;
        data: Banner[];
    }>;
    findAllAdmin(): Promise<{
        message: string;
        data: Banner[];
    }>;
    findOne(id: number): Promise<{
        message: string;
        data: Banner;
    }>;
    update(id: number, dto: UpdateBannerDto, image?: any): Promise<{
        message: string;
        data: Banner;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
