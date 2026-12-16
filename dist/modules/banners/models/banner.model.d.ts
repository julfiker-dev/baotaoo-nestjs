import { Model } from 'sequelize-typescript';
export declare enum HeroTone {
    EMERALD = "emerald",
    AMBER = "amber",
    ROSE = "rose"
}
export declare class Banner extends Model {
    id: number;
    image: string;
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    href: string;
    tone: HeroTone;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}
