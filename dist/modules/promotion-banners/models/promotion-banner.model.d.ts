import { Model } from 'sequelize-typescript';
export declare enum BannerTone {
    DARK = "dark",
    LIGHT = "light"
}
export declare class PromotionBanner extends Model {
    id: number;
    image: string;
    eyebrow: string | null;
    title: string;
    text: string | null;
    cta: string;
    href: string;
    tone: BannerTone;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}
