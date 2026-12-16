var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var FlashSaleService_1;
import { Inject, Injectable, Logger, NotFoundException, UnprocessableEntityException, } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { MailerService } from '@nestjs-modules/mailer';
import { Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { mailConfig } from "../../config/configuration.js";
import { paginationMeta, paginationOptions, } from "../../common/utils/pagination.util.js";
import { discountPrice } from "../../common/utils/slug.util.js";
import { Category } from "../categories/models/category.model.js";
import { Newsletter } from "../newsletter/models/newsletter.model.js";
import { SETTINGS_ID as SITE_SETTINGS_ID, Setting, } from "../settings/models/setting.model.js";
import { Product } from "../products/models/product.model.js";
import { ProductImage } from "../products/models/product-image.model.js";
import { FlashSaleProduct } from "./models/flash-sale-product.model.js";
import { FlashSale } from "./models/flash-sale.model.js";
const SETTINGS_ID = 1;
const thumbnail = (table) => Sequelize.literal(`(SELECT url FROM product_images WHERE product_images.product_id = ${table}.id ORDER BY sort_order ASC LIMIT 1)`);
const MAIL_BATCH = 50;
let FlashSaleService = FlashSaleService_1 = class FlashSaleService {
    constructor(flashSaleModel, flashProductModel, productModel, newsletterModel, settingModel, mailerService, mail) {
        this.flashSaleModel = flashSaleModel;
        this.flashProductModel = flashProductModel;
        this.productModel = productModel;
        this.newsletterModel = newsletterModel;
        this.settingModel = settingModel;
        this.mailerService = mailerService;
        this.mail = mail;
        this.logger = new Logger(FlashSaleService_1.name);
    }
    async running(productIds) {
        if (!productIds.length)
            return null;
        const settings = await this.flashSaleModel.findByPk(SETTINGS_ID);
        if (!settings || !isRunning(settings))
            return null;
        const rows = await this.flashProductModel.findAll({
            where: { product_id: [...new Set(productIds.map(Number))] },
            attributes: ['product_id', 'offer'],
            raw: true,
        });
        if (!rows.length)
            return null;
        return {
            end_at: settings.end_at,
            offers: new Map(rows.map((r) => [Number(r.product_id), Number(r.offer)])),
        };
    }
    async apply(products) {
        const ids = products.flatMap((p) => [
            p.id,
            ...(p.related_products ?? []).map((r) => r.id),
        ]);
        const sale = await this.running(ids);
        products.forEach((p) => withFlash(p, sale));
        return products;
    }
    async findPublic() {
        const settings = await this.flashSaleModel.findByPk(SETTINGS_ID);
        if (!settings || !isRunning(settings)) {
            return { message: 'No flash sale running', data: [] };
        }
        const items = await this.flashProductModel.findAll({
            attributes: ['product_id'],
            include: [
                {
                    model: Product,
                    as: 'product',
                    required: true,
                    where: { is_active: true },
                    attributes: [
                        'id',
                        'name',
                        'slug',
                        'selling_price',
                        'offer',
                        'offer_price',
                        'stock',
                        'stock_status',
                    ],
                    include: [
                        {
                            model: Category,
                            as: 'categories',
                            attributes: ['id', 'name', 'slug'],
                            through: { attributes: [] },
                        },
                        {
                            model: ProductImage,
                            as: 'images',
                            attributes: ['id', 'url', 'sort_order'],
                            separate: true,
                            order: [['sort_order', 'ASC']],
                        },
                    ],
                },
            ],
            order: [['created_at', 'DESC']],
        });
        const products = await this.apply(items.map(({ product }) => ({ ...product.toJSON(), wish_list: false })));
        return {
            message: 'Flash sale products fetched successfully',
            data: products,
        };
    }
    async findAdmin({ page, limit }) {
        const { rows, count } = await this.flashProductModel.findAndCountAll({
            attributes: ['id', 'product_id', 'offer', 'offer_price', 'created_at'],
            include: [
                {
                    model: Product,
                    as: 'product',
                    required: true,
                    attributes: [
                        'id',
                        'name',
                        'selling_price',
                        [thumbnail('product'), 'thumbnail'],
                    ],
                },
            ],
            ...paginationOptions(page, limit),
        });
        return {
            message: 'Flash sale products fetched successfully',
            data: rows,
            meta: paginationMeta(page, limit, count),
        };
    }
    async findSettings() {
        const settings = await this.flashSaleModel.findByPk(SETTINGS_ID);
        return {
            message: 'Flash sale settings fetched successfully',
            data: settings,
        };
    }
    async saveSettings(dto) {
        const start_at = new Date(dto.start_at);
        const end_at = new Date(dto.end_at);
        if (end_at <= start_at) {
            const message = 'End time must be after start time';
            throw new UnprocessableEntityException({
                message,
                errors: [{ field: 'end_at', message }],
            });
        }
        const fields = { start_at, end_at, is_active: dto.is_active };
        const existing = await this.flashSaleModel.findByPk(SETTINGS_ID);
        if (existing) {
            await existing.update(fields);
            return { message: 'Flash sale updated successfully', data: existing };
        }
        const settings = await this.flashSaleModel.create({
            id: SETTINGS_ID,
            ...fields,
        });
        return { message: 'Flash sale created successfully', data: settings };
    }
    async addProduct({ product_id, offer }) {
        const product = await this.productModel.findByPk(product_id, {
            attributes: ['id', 'selling_price'],
        });
        if (!product)
            throw new NotFoundException('Product not found');
        const isNew = !(await this.flashProductModel.count({
            where: { product_id },
        }));
        const [item] = await this.flashProductModel.upsert({
            product_id,
            offer,
            offer_price: discountPrice(product.selling_price, offer),
        });
        if (isNew) {
            setImmediate(() => {
                this.mailSubscribers(product_id, offer).catch((error) => this.logger.error(`Flash sale mail failed (product #${product_id})`, error));
            });
        }
        return { message: 'Product added to flash sale', data: item };
    }
    async removeProduct(productId) {
        const deleted = await this.flashProductModel.destroy({
            where: { product_id: productId },
        });
        if (!deleted)
            throw new NotFoundException('Product is not in the flash sale');
        return { message: 'Product removed from flash sale', data: null };
    }
    async mailSubscribers(productId, offer) {
        const sale = await this.flashSaleModel.findByPk(SETTINGS_ID);
        if (!sale?.is_active || sale.end_at.getTime() <= Date.now())
            return;
        const product = await this.productModel.findByPk(productId, {
            attributes: [
                'id',
                'name',
                'slug',
                'selling_price',
                [thumbnail('Product'), 'thumbnail'],
            ],
        });
        if (!product)
            return;
        const settings = await this.settingModel.findByPk(SITE_SETTINGS_ID, {
            attributes: ['company_email'],
        });
        const context = {
            product_name: product.name,
            product_image: product.get('thumbnail') ?? null,
            product_url: `${this.mail.url}/products/${product.slug}`,
            offer: Number(offer),
            selling_price: taka(product.selling_price),
            offer_price: taka(discountPrice(product.selling_price, offer)),
            starts_at: sale.start_at.getTime() > Date.now() ? dhakaTime(sale.start_at) : null,
            ends_at: dhakaTime(sale.end_at),
            company_email: settings?.company_email ?? null,
            frontendurl: this.mail.url,
            year: new Date().getFullYear(),
        };
        const subject = `Flash Sale: ${context.offer}% off ${product.name}`;
        let lastId = 0;
        let sent = 0;
        let failed = 0;
        for (;;) {
            const batch = await this.newsletterModel.findAll({
                where: { is_active: true, id: { [Op.gt]: lastId } },
                attributes: ['id', 'email'],
                order: [['id', 'ASC']],
                limit: MAIL_BATCH,
                raw: true,
            });
            if (!batch.length)
                break;
            lastId = batch[batch.length - 1].id;
            const results = await Promise.allSettled(batch.map(({ email }) => this.mailerService.sendMail({
                to: email,
                subject,
                template: 'discount',
                context,
            })));
            results.forEach((result, i) => {
                if (result.status === 'fulfilled')
                    sent += 1;
                else {
                    failed += 1;
                    this.logger.warn(`Flash sale mail to ${batch[i].email} failed: ${String(result.reason)}`);
                }
            });
        }
        this.logger.log(`Flash sale mail (product #${productId}): ${sent} sent, ${failed} failed`);
    }
};
FlashSaleService = FlashSaleService_1 = __decorate([
    Injectable(),
    __param(0, InjectModel(FlashSale)),
    __param(1, InjectModel(FlashSaleProduct)),
    __param(2, InjectModel(Product)),
    __param(3, InjectModel(Newsletter)),
    __param(4, InjectModel(Setting)),
    __param(6, Inject(mailConfig.KEY)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, MailerService, void 0])
], FlashSaleService);
export { FlashSaleService };
function isRunning(settings) {
    const now = Date.now();
    return (settings.is_active &&
        settings.start_at.getTime() <= now &&
        now < settings.end_at.getTime());
}
function withFlash(product, sale) {
    const offer = sale?.offers.get(Number(product.id));
    if (offer) {
        setOffer(product, offer);
        for (const variation of product.variations ?? []) {
            for (const value of variation.values ?? []) {
                if (value.variants?.selling_price != null)
                    setOffer(value.variants, offer);
            }
        }
        product.flash_sale = { offer, end_at: sale.end_at };
    }
    else {
        product.flash_sale = null;
    }
    (product.related_products ?? []).forEach((r) => withFlash(r, sale));
}
function setOffer(target, offer) {
    target.offer = offer;
    target.offer_price = Number(discountPrice(target.selling_price, offer));
}
const taka = (value) => `৳${Number(value ?? 0).toLocaleString('en-US')}`;
const dhakaTime = (date) => date.toLocaleString('en-GB', {
    timeZone: 'Asia/Dhaka',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
});
//# sourceMappingURL=flash-sale.service.js.map