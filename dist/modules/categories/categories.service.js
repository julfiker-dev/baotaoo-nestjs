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
import { buildCategoryTree } from "../../common/utils/category-tree.util.js";
import { paginationMeta, paginationOptions, } from "../../common/utils/pagination.util.js";
import { generateSlug } from "../../common/utils/slug.util.js";
import { StorageService } from "../../shared/storage/storage.service.js";
import { Category } from "./models/category.model.js";
let CategoriesService = class CategoriesService {
    constructor(categoryModel, storageService) {
        this.categoryModel = categoryModel;
        this.storageService = storageService;
    }
    async create(dto, image) {
        const parentId = dto.parent_id ? Number(dto.parent_id) : null;
        const uploaded = image && (await this.storageService.upload('categories', image));
        console.log(dto);
        try {
            const category = await this.categoryModel.create({
                name: dto.name,
                parent_id: parentId,
                image: uploaded ? uploaded.url : null,
                is_active: dto.is_active ?? true,
            });
            void category.update({
                slug: generateSlug(category.name, category.id),
            });
            return { message: 'Category created successfully', data: category };
        }
        catch (error) {
            if (uploaded)
                await this.storageService.remove(uploaded.key);
            throw error;
        }
    }
    async findAll(query) {
        const { page, limit, search, status, permission_type } = query;
        const where = {};
        if (permission_type === 'admin') {
            if (search) {
                where.name = { [Op.like]: `%${search}%` };
            }
            else if (status === 'active') {
                where.is_active = true;
            }
            else if (status === 'inactive') {
                where.is_active = false;
            }
        }
        else {
            where.is_active = true;
        }
        const { rows, count } = await this.categoryModel.findAndCountAll({
            where,
            ...paginationOptions(page, limit),
        });
        return {
            message: 'Categories fetched successfully',
            data: buildCategoryTree(rows.map((row) => row.get({ plain: true }))),
            meta: paginationMeta(page, limit, count),
        };
    }
    async findOne(id) {
        const category = await this.categoryModel.findOne({
            where: { id: Number(id) },
            include: [{ model: Category, as: 'children' }],
        });
        if (!category)
            throw new NotFoundException('Category not found');
        return { message: 'Single Category fetched successfully', data: category };
    }
    async update(id, dto, image) {
        const category = await this.categoryModel.findByPk(id);
        if (!category)
            throw new NotFoundException('Category not found');
        const oldImage = category.image;
        const uploaded = image && (await this.storageService.upload('categories', image));
        await category.update({
            name: dto.name ?? category.name,
            image: uploaded ? uploaded.url : oldImage,
            is_active: dto.is_active,
        });
        if (uploaded && oldImage) {
            void this.storageService.remove(oldImage);
        }
        return { message: 'Category updated successfully', data: category };
    }
    async remove(id) {
        const category = await this.categoryModel.findByPk(id);
        if (!category)
            throw new NotFoundException('Category not found');
        const children = await this.categoryModel.count({
            where: { parent_id: id },
        });
        if (children) {
            throw new UnprocessableEntityException({
                message: 'Category has subcategories',
                errors: [{ field: 'id', message: 'Delete its subcategories first' }],
            });
        }
        await category.destroy();
        if (category.image) {
            await this.storageService.remove(category.image);
        }
        return {
            message: 'Category deleted successfully',
            data: null,
        };
    }
};
CategoriesService = __decorate([
    Injectable(),
    __param(0, InjectModel(Category)),
    __metadata("design:paramtypes", [Object, StorageService])
], CategoriesService);
export { CategoriesService };
//# sourceMappingURL=categories.service.js.map