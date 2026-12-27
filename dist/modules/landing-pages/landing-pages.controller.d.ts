import { CreateGuestOrderDto } from "../orders/dto/create-order.dto";
import { CreateLandingPageDto, UpdateLandingPageDto, UpdateLandingPageStatusDto } from './dto/create-landing-page.dto';
import { QueryLandingPageDto } from './dto/query-landing-page.dto';
import { LandingPagesService } from './landing-pages.service';
export declare class LandingPagesController {
    private readonly landingPagesService;
    constructor(landingPagesService: LandingPagesService);
    create(dto: CreateLandingPageDto, userId: string): Promise<{
        message: string;
        data: import("./models/landing-page.model").LandingPage;
    }>;
    findAllAdmin(query: QueryLandingPageDto): Promise<{
        message: string;
        data: import("./models/landing-page.model").LandingPage[];
        meta: {
            stats: {
                total: number;
                published: number;
                orders: number;
            };
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOneAdmin(id: number): Promise<{
        message: string;
        data: import("./models/landing-page.model").LandingPage;
    }>;
    uploadImage(image?: any): Promise<{
        message: string;
        data: {
            url: string;
        };
    }>;
    update(id: number, dto: UpdateLandingPageDto): Promise<{
        message: string;
        data: import("./models/landing-page.model").LandingPage;
    }>;
    updateStatus(id: number, dto: UpdateLandingPageStatusDto): Promise<{
        message: string;
        data: import("./models/landing-page.model").LandingPage;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
    findPublicLinks(): Promise<{
        message: string;
        data: import("./models/landing-page.model").LandingPage[];
    }>;
    findPublic(slug: string): Promise<{
        message: string;
        data: any;
    }>;
    placeOrder(slug: string, dto: CreateGuestOrderDto): Promise<{
        message: string;
        data: import("../orders/models/order.model").Order;
    }>;
}
