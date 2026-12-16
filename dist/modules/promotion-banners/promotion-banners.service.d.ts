import { StorageService } from "../../shared/storage/storage.service";
import type { CreatePromotionBannerDto, UpdatePromotionBannerDto } from './dto/create-promotion-banner.dto';
import { PromotionBanner } from './models/promotion-banner.model';
export declare class PromotionBannersService {
    private readonly bannerModel;
    private readonly storageService;
    constructor(bannerModel: typeof PromotionBanner, storageService: StorageService);
    create(dto: CreatePromotionBannerDto, image?: any): Promise<{
        message: string;
        data: PromotionBanner;
    }>;
    findAllPublic(): Promise<{
        message: string;
        data: PromotionBanner[];
    }>;
    findAllAdmin(): Promise<{
        message: string;
        data: PromotionBanner[];
    }>;
    update(id: number, dto: UpdatePromotionBannerDto, image?: any): Promise<{
        message: string;
        data: PromotionBanner;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
