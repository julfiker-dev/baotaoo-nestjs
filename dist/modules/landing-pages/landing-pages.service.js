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
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { throwFieldError } from "../../common/utils/app-error.js";
import { paginationMeta, paginationOptions } from "../../common/utils/pagination.util.js";
import { OrdersService } from "../orders/orders.service.js";
import { Product } from "../products/models/product.model.js";
import { SETTINGS_ID, Setting } from "../settings/models/setting.model.js";
import { StorageService, UPLOADS_PREFIX } from "../../shared/storage/storage.service.js";
import { LANDING_UPLOAD_FOLDER, LandingPageStatus, RESERVED_SLUGS, } from "./landing-page.constants.js";
import { LandingPage } from "./models/landing-page.model.js";
const OWN_UPLOADS = `${UPLOADS_PREFIX}${LANDING_UPLOAD_FOLDER}/`;
function uploadsIn(...values) {
    const found = new Set();
    const walk = (v) => {
        if (typeof v === 'string') {
            if (v.includes(OWN_UPLOADS))
                found.add(v);
        }
        else if (Array.isArray(v)) {
            v.forEach(walk);
        }
        else if (v && typeof v === 'object') {
            Object.values(v).forEach(walk);
        }
    };
    values.forEach(walk);
    return found;
}
let LandingPagesService = class LandingPagesService {
    constructor(pageModel, productModel, settingModel, storageService, ordersService) {
        this.pageModel = pageModel;
        this.productModel = productModel;
        this.settingModel = settingModel;
        this.storageService = storageService;
        this.ordersService = ordersService;
    }
    async create(dto, userId) {
        await this.checkSlug(dto.slug);
        await this.checkProduct(dto.product_id);
        const page = await this.pageModel.create({
            ...dto,
            product_id: dto.product_id ?? null,
            status: dto.status ?? LandingPageStatus.UNPUBLISHED,
            template: dto.template ?? 'blank',
            published_at: dto.status === LandingPageStatus.PUBLISHED ? new Date() : null,
            created_by: userId,
        });
        return { message: 'Landing page created successfully', data: page };
    }
    async findAllAdmin(query) {
        const { page, limit, search, status } = query;
        const where = {};
        if (status)
            Object.assign(where, { status });
        if (search?.trim()) {
            const like = `%${search.trim()}%`;
            Object.assign(where, { [Op.or]: [{ title: { [Op.like]: like } }, { slug: { [Op.like]: like } }] });
        }
        const [{ rows, count }, stats] = await Promise.all([
            this.pageModel.findAndCountAll({
                where,
                ...paginationOptions(page, limit),
                order: [['updated_at', 'DESC']],
            }),
            this.stats(),
        ]);
        return {
            message: 'Landing pages fetched successfully',
            data: rows,
            meta: { ...paginationMeta(page, limit, count), stats },
        };
    }
    async findOneAdmin(id) {
        return { message: 'Landing page fetched successfully', data: await this.getOrFail(id) };
    }
    async update(id, dto) {
        const page = await this.getOrFail(id);
        if (dto.slug && dto.slug !== page.slug)
            await this.checkSlug(dto.slug, id);
        if (dto.product_id !== undefined)
            await this.checkProduct(dto.product_id);
        const before = uploadsIn(page.theme, page.product_data, page.blocks);
        const becomesPublished = dto.status === LandingPageStatus.PUBLISHED && page.status !== LandingPageStatus.PUBLISHED;
        await page.update({
            ...dto,
            ...(becomesPublished && { published_at: new Date() }),
        });
        const after = uploadsIn(page.theme, page.product_data, page.blocks);
        await this.removeUnused([...before].filter((url) => !after.has(url)), id);
        return { message: 'Landing page updated successfully', data: page };
    }
    async updateStatus(id, status) {
        const page = await this.getOrFail(id);
        await page.update({
            status,
            ...(status === LandingPageStatus.PUBLISHED && !page.published_at && { published_at: new Date() }),
        });
        const message = status === LandingPageStatus.PUBLISHED ? 'Landing page published' : 'Landing page unpublished';
        return { message, data: page };
    }
    async remove(id) {
        const page = await this.getOrFail(id);
        const photos = uploadsIn(page.theme, page.product_data, page.blocks);
        await page.destroy();
        await this.removeUnused([...photos], id);
        return { message: 'Landing page deleted successfully', data: null };
    }
    async uploadImage(image) {
        if (!image)
            throwFieldError('Image is required', [{ field: 'image', message: 'Image is required' }]);
        const { url } = await this.storageService.upload(LANDING_UPLOAD_FOLDER, image);
        return { message: 'Image uploaded successfully', data: { url } };
    }
    async findPublicLinks() {
        const rows = await this.pageModel.findAll({
            where: { status: LandingPageStatus.PUBLISHED },
            attributes: ['slug', 'updated_at'],
            order: [['updated_at', 'DESC']],
        });
        return { message: 'Landing page links fetched successfully', data: rows };
    }
    async findPublic(slug) {
        const page = await this.pageModel.findOne({
            where: { slug, status: LandingPageStatus.PUBLISHED },
            attributes: ['id', 'title', 'slug', 'template', 'product_id', 'theme', 'product_data', 'blocks', 'updated_at'],
        });
        if (!page)
            throw new NotFoundException('Landing page not found');
        const settings = await this.settingModel.findByPk(SETTINGS_ID, {
            attributes: ['inside_dhaka', 'outside_dhaka'],
        });
        const json = page.toJSON();
        return {
            message: 'Landing page fetched successfully',
            data: {
                ...json,
                blocks: json.blocks.filter((b) => !b.hidden),
                delivery: {
                    inside_dhaka: Number(settings?.inside_dhaka ?? 0),
                    outside_dhaka: Number(settings?.outside_dhaka ?? 0),
                },
            },
        };
    }
    async placeOrder(slug, dto) {
        const page = await this.pageModel.findOne({
            where: { slug, status: LandingPageStatus.PUBLISHED },
            attributes: ['id', 'product_id'],
        });
        if (!page)
            throw new NotFoundException('Landing page not found');
        if (!page.product_id)
            throw new BadRequestException('This page has no product to order yet');
        if (dto.items.some((item) => item.product_id !== page.product_id)) {
            throwFieldError('This page only sells its own product', [
                { field: 'items', message: 'Only the product of this page can be ordered here' },
            ]);
        }
        const result = await this.ordersService.createGuest(dto);
        await this.pageModel.increment('orders_count', { where: { id: page.id } });
        return result;
    }
    async getOrFail(id) {
        const page = await this.pageModel.findByPk(id);
        if (!page)
            throw new NotFoundException('Landing page not found');
        return page;
    }
    async stats() {
        const [total, published, orders] = await Promise.all([
            this.pageModel.count(),
            this.pageModel.count({ where: { status: LandingPageStatus.PUBLISHED } }),
            this.pageModel.sum('orders_count'),
        ]);
        return { total, published, orders: Number(orders) || 0 };
    }
    async checkSlug(slug, exceptId) {
        if (RESERVED_SLUGS.has(slug)) {
            throwFieldError('This page link is reserved', [
                { field: 'slug', message: `"${slug}" is used by the website. Pick another page link.` },
            ]);
        }
        const taken = await this.pageModel.findOne({
            where: { slug, ...(exceptId && { id: { [Op.ne]: exceptId } }) },
            attributes: ['id'],
        });
        if (taken) {
            throwFieldError('This page link is already used', [
                { field: 'slug', message: `/${slug} is already used by another landing page` },
            ]);
        }
    }
    async checkProduct(productId) {
        if (!productId)
            return;
        const exists = await this.productModel.count({ where: { id: productId } });
        if (!exists) {
            throwFieldError('Product not found', [{ field: 'product_id', message: 'Pick an existing product' }]);
        }
    }
    async removeUnused(urls, exceptId) {
        if (!urls.length)
            return;
        const others = await this.pageModel.findAll({
            where: { id: { [Op.ne]: exceptId } },
            attributes: ['theme', 'product_data', 'blocks'],
        });
        const used = uploadsIn(others.map((p) => [p.theme, p.product_data, p.blocks]));
        await Promise.all(urls.filter((url) => !used.has(url)).map((url) => this.storageService.remove(url)));
    }
};
LandingPagesService = __decorate([
    Injectable(),
    __param(0, InjectModel(LandingPage)),
    __param(1, InjectModel(Product)),
    __param(2, InjectModel(Setting)),
    __metadata("design:paramtypes", [Object, Object, Object, StorageService,
        OrdersService])
], LandingPagesService);
export { LandingPagesService };
//# sourceMappingURL=landing-pages.service.js.map