import type { ConfigType } from '@nestjs/config';
import { MailerService } from '@nestjs-modules/mailer';
import { mailConfig } from "../../config/configuration";
import type { PaginationQueryDto } from "../../common/dto/pagination-query.dto";
import { Newsletter } from "../newsletter/models/newsletter.model";
import { Setting } from "../settings/models/setting.model";
import { Product } from "../products/models/product.model";
import type { AddFlashSaleProductDto } from './dto/add-flash-sale-product.dto';
import type { UpdateFlashSaleDto } from './dto/update-flash-sale.dto';
import { FlashSaleProduct } from './models/flash-sale-product.model';
import { FlashSale } from './models/flash-sale.model';
export declare class FlashSaleService {
    private readonly flashSaleModel;
    private readonly flashProductModel;
    private readonly productModel;
    private readonly newsletterModel;
    private readonly settingModel;
    private readonly mailerService;
    private readonly mail;
    private readonly logger;
    constructor(flashSaleModel: typeof FlashSale, flashProductModel: typeof FlashSaleProduct, productModel: typeof Product, newsletterModel: typeof Newsletter, settingModel: typeof Setting, mailerService: MailerService, mail: ConfigType<typeof mailConfig>);
    running(productIds: number[]): Promise<RunningSale | null>;
    apply<T extends Record<string, any>>(products: T[]): Promise<T[]>;
    findPublic(): Promise<{
        message: string;
        data: any[];
    }>;
    findAdmin({ page, limit }: PaginationQueryDto): Promise<{
        message: string;
        data: FlashSaleProduct[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findSettings(): Promise<{
        message: string;
        data: FlashSale | null;
    }>;
    saveSettings(dto: UpdateFlashSaleDto): Promise<{
        message: string;
        data: FlashSale;
    }>;
    addProduct({ product_id, offer }: AddFlashSaleProductDto): Promise<{
        message: string;
        data: FlashSaleProduct;
    }>;
    removeProduct(productId: number): Promise<{
        message: string;
        data: null;
    }>;
    private mailSubscribers;
}
export type RunningSale = {
    end_at: Date;
    offers: Map<number, number>;
};
