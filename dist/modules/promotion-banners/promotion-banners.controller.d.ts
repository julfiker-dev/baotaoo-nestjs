import { CreatePromotionBannerDto, UpdatePromotionBannerDto } from './dto/create-promotion-banner.dto';
import { PromotionBannersService } from './promotion-banners.service';
export declare class PromotionBannersController {
    private readonly bannersService;
    constructor(bannersService: PromotionBannersService);
    create(dto: CreatePromotionBannerDto, image?: any): Promise<{
        message: string;
        data: import("./models/promotion-banner.model").PromotionBanner;
    }>;
    findAllAdmin(): Promise<{
        message: string;
        data: import("./models/promotion-banner.model").PromotionBanner[];
    }>;
    findAll(): Promise<{
        message: string;
        data: import("./models/promotion-banner.model").PromotionBanner[];
    }>;
    update(id: number, dto: UpdatePromotionBannerDto, image?: any): Promise<{
        message: string;
        data: import("./models/promotion-banner.model").PromotionBanner;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
