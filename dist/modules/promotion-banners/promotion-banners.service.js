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
import { Injectable, NotFoundException, UnprocessableEntityException, } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { StorageService } from "../../shared/storage/storage.service.js";
import { PromotionBanner } from "./models/promotion-banner.model.js";
const FOLDER = 'promotion-banners';
let PromotionBannersService = class PromotionBannersService {
    constructor(bannerModel, storageService) {
        this.bannerModel = bannerModel;
        this.storageService = storageService;
    }
    async create(dto, image) {
        if (!image) {
            throw new UnprocessableEntityException({
                message: 'Banner image is required',
                errors: [{ field: 'image', message: 'Banner image is required' }],
            });
        }
        const uploaded = await this.storageService.upload(FOLDER, image);
        try {
            const banner = await this.bannerModel.create({
                image: uploaded.url,
                eyebrow: dto.eyebrow || null,
                title: dto.title,
                text: dto.text || null,
                cta: dto.cta,
                href: dto.href,
                ...(dto.tone && { tone: dto.tone }),
                is_active: dto.is_active ?? true,
            });
            return { message: 'Promotion banner created successfully', data: banner };
        }
        catch (error) {
            await this.storageService.remove(uploaded.key);
            throw error;
        }
    }
    async findAllPublic() {
        const banners = await this.bannerModel.findAll({
            where: { is_active: true },
            order: [['id', 'ASC']],
        });
        return { message: 'Promotion banners fetched successfully', data: banners };
    }
    async findAllAdmin() {
        const banners = await this.bannerModel.findAll({ order: [['id', 'ASC']] });
        return { message: 'Promotion banners fetched successfully', data: banners };
    }
    async update(id, dto, image) {
        const banner = await this.bannerModel.findByPk(id);
        if (!banner)
            throw new NotFoundException('Promotion banner not found');
        const oldImage = banner.image;
        const uploaded = image && (await this.storageService.upload(FOLDER, image));
        const { image: _file, ...fields } = dto;
        await banner.update({
            ...fields,
            ...(uploaded && { image: uploaded.url }),
        });
        if (uploaded)
            void this.storageService.remove(oldImage);
        return { message: 'Promotion banner updated successfully', data: banner };
    }
    async remove(id) {
        const banner = await this.bannerModel.findByPk(id);
        if (!banner)
            throw new NotFoundException('Promotion banner not found');
        await banner.destroy();
        await this.storageService.remove(banner.image);
        return { message: 'Promotion banner deleted successfully', data: null };
    }
};
PromotionBannersService = __decorate([
    Injectable(),
    __param(0, InjectModel(PromotionBanner)),
    __metadata("design:paramtypes", [Object, StorageService])
], PromotionBannersService);
export { PromotionBannersService };
//# sourceMappingURL=promotion-banners.service.js.map