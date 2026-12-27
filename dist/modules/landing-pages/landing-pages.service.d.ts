import type { CreateGuestOrderDto } from "../orders/dto/create-order.dto";
import { OrdersService } from "../orders/orders.service";
import { Product } from "../products/models/product.model";
import { Setting } from "../settings/models/setting.model";
import { StorageService } from "../../shared/storage/storage.service";
import type { CreateLandingPageDto, UpdateLandingPageDto } from './dto/create-landing-page.dto';
import type { QueryLandingPageDto } from './dto/query-landing-page.dto';
import { LandingPageStatus } from './landing-page.constants';
import { LandingPage } from './models/landing-page.model';
export declare class LandingPagesService {
    private readonly pageModel;
    private readonly productModel;
    private readonly settingModel;
    private readonly storageService;
    private readonly ordersService;
    constructor(pageModel: typeof LandingPage, productModel: typeof Product, settingModel: typeof Setting, storageService: StorageService, ordersService: OrdersService);
    create(dto: CreateLandingPageDto, userId: number | null): Promise<{
        message: string;
        data: LandingPage;
    }>;
    findAllAdmin(query: QueryLandingPageDto): Promise<{
        message: string;
        data: LandingPage[];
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
        data: LandingPage;
    }>;
    update(id: number, dto: UpdateLandingPageDto): Promise<{
        message: string;
        data: LandingPage;
    }>;
    updateStatus(id: number, status: LandingPageStatus): Promise<{
        message: string;
        data: LandingPage;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
    uploadImage(image?: any): Promise<{
        message: string;
        data: {
            url: string;
        };
    }>;
    findPublicLinks(): Promise<{
        message: string;
        data: LandingPage[];
    }>;
    findPublic(slug: string): Promise<{
        message: string;
        data: any;
    }>;
    placeOrder(slug: string, dto: CreateGuestOrderDto): Promise<{
        message: string;
        data: import("../orders/models/order.model").Order;
    }>;
    private getOrFail;
    private stats;
    private checkSlug;
    private checkProduct;
    private removeUnused;
}
