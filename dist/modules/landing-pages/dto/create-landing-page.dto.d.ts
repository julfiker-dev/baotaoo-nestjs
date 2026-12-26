import { LandingPageStatus } from '../landing-page.constants';
export declare class CreateLandingPageDto {
    title: string;
    slug: string;
    status?: LandingPageStatus;
    template?: string;
    product_id?: number | null;
    theme: Record<string, unknown>;
    product_data: Record<string, unknown>;
    blocks: Record<string, unknown>[];
}
declare const UpdateLandingPageDto_base: import("@nestjs/common").Type<Partial<CreateLandingPageDto>>;
export declare class UpdateLandingPageDto extends UpdateLandingPageDto_base {
}
export declare class UpdateLandingPageStatusDto {
    status: LandingPageStatus;
}
export {};
