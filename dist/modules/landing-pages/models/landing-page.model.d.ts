import { Model } from 'sequelize-typescript';
import { LandingPageStatus } from '../landing-page.constants';
export declare class LandingPage extends Model {
    id: number;
    title: string;
    slug: string;
    status: LandingPageStatus;
    template: string;
    product_id: number | null;
    theme: Record<string, unknown>;
    product_data: Record<string, unknown>;
    blocks: Record<string, unknown>[];
    orders_count: number;
    published_at: Date | null;
    created_by: number | null;
    created_at: Date;
    updated_at: Date;
}
