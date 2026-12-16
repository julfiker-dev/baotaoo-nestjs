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
import { Op } from 'sequelize';
import { paginationMeta, paginationOptions, } from "../../common/utils/pagination.util.js";
import { generateSlug } from "../../common/utils/slug.util.js";
import { StorageService } from "../../shared/storage/storage.service.js";
import { Brand } from "./models/brand.model.js";
let BrandsService = class BrandsService {
    constructor(brandModel, storageService) {
        this.brandModel = brandModel;
        this.storageService = storageService;
    }
    async create(dto, logo) {
        const exists = await this.brandModel.findOne({ where: { name: dto.name } });
        if (exists) {
            throw new UnprocessableEntityException({
                message: 'Brand already exists',
                errors: [
                    { field: 'name', message: 'A brand with this name already exists' },
                ],
            });
        }
        const uploaded = logo && (await this.storageService.upload('brands', logo));
        try {
            const brand = await this.brandModel.create({
                name: dto.name,
                logo: uploaded ? uploaded.url : null,
                is_active: dto.is_active ?? true,
            });
            void brand.update({
                slug: generateSlug(brand.name, brand.id),
            });
            return { message: 'Brand created successfully', data: brand };
        }
        catch (error) {
            if (uploaded)
                await this.storageService.remove(uploaded.key);
            throw error;
        }
    }
    async findAll(query) {
        const { page, limit, search, status } = query;
        const where = {};
        if (search) {
            where.name = { [Op.like]: `%${search}%` };
        }
        else if (status === 'active') {
            where.is_active = true;
        }
        else if (status === 'inactive') {
            where.is_active = false;
        }
        const { rows, count } = await this.brandModel.findAndCountAll({
            where,
            ...paginationOptions(page, limit),
        });
        return {
            message: 'Brands fetched successfully',
            data: rows,
            meta: paginationMeta(page, limit, count),
        };
    }
    async findOne(id) {
        const brand = await this.brandModel.findOne({
            where: { id: Number(id) },
        });
        if (!brand)
            throw new NotFoundException('Brand not found');
        return { message: 'Single Brand fetched successfully', data: brand };
    }
    async update(id, dto, logo) {
        const brand = await this.brandModel.findByPk(id);
        if (!brand)
            throw new NotFoundException('Brand not found');
        const oldLogo = brand.logo;
        const uploaded = logo && (await this.storageService.upload('brands', logo));
        await brand.update({
            name: dto.name ?? brand.name,
            logo: uploaded ? uploaded.url : oldLogo,
        });
        if (uploaded && oldLogo)
            void this.storageService.remove(oldLogo);
        return { message: 'Brand updated successfully', data: brand };
    }
    async remove(id) {
        const brand = await this.brandModel.findByPk(id);
        if (!brand)
            throw new NotFoundException('Brand not found');
        await brand.destroy();
        if (brand.logo) {
            await this.storageService.remove(brand.logo);
        }
        return {
            message: 'Brand deleted successfully',
            data: null,
        };
    }
};
BrandsService = __decorate([
    Injectable(),
    __param(0, InjectModel(Brand)),
    __metadata("design:paramtypes", [Object, StorageService])
], BrandsService);
export { BrandsService };
//# sourceMappingURL=brands.service.js.map