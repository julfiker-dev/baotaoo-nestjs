import { BannersService } from './banners.service';
import { CreateBannerDto, UpdateBannerDto } from './dto/create-banner.dto';
export declare class BannersController {
    private readonly bannersService;
    constructor(bannersService: BannersService);
    create(dto: CreateBannerDto, image?: any): Promise<{
        message: string;
        data: import("./models/banner.model").Banner;
    }>;
    findAllAdmin(): Promise<{
        message: string;
        data: import("./models/banner.model").Banner[];
    }>;
    findOne(id: number): Promise<{
        message: string;
        data: import("./models/banner.model").Banner;
    }>;
    findAll(): Promise<{
        message: string;
        data: import("./models/banner.model").Banner[];
    }>;
    update(id: number, dto: UpdateBannerDto, image?: any): Promise<{
        message: string;
        data: import("./models/banner.model").Banner;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
