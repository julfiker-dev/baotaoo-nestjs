import { BannerTone } from '../models/promotion-banner.model';
export declare class CreatePromotionBannerDto {
    eyebrow?: string;
    title: string;
    text?: string;
    cta: string;
    href: string;
    tone?: BannerTone;
    is_active?: boolean;
    image?: unknown;
}
declare const UpdatePromotionBannerDto_base: import("@nestjs/common").Type<Partial<CreatePromotionBannerDto>>;
export declare class UpdatePromotionBannerDto extends UpdatePromotionBannerDto_base {
}
export {};
