import { HeroTone } from '../models/banner.model';
export declare class CreateBannerDto {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    href: string;
    tone?: HeroTone;
    is_active?: boolean;
    image?: unknown;
}
declare const UpdateBannerDto_base: import("@nestjs/common").Type<Partial<CreateBannerDto>>;
export declare class UpdateBannerDto extends UpdateBannerDto_base {
}
export {};
