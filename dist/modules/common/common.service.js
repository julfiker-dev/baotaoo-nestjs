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
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { buildCategoryTree, } from "../../common/utils/category-tree.util.js";
import { Brand } from "../brands/models/brand.model.js";
import { Category } from "../categories/models/category.model.js";
import { Product } from "../products/models/product.model.js";
export var OptionType;
(function (OptionType) {
    OptionType["BRAND"] = "brand";
    OptionType["CATEGORY"] = "category";
})(OptionType || (OptionType = {}));
let CommonService = class CommonService {
    constructor(brandModel, categoryModel, productModel) {
        this.brandModel = brandModel;
        this.categoryModel = categoryModel;
        this.productModel = productModel;
    }
    async findOptions(type) {
        if (type === OptionType.BRAND) {
            const brands = await this.brandModel.findAll({
                attributes: [
                    ['name', 'label'],
                    ['id', 'value'],
                ],
                order: [['created_at', 'DESC']],
                raw: true,
            });
            return { message: 'Brands fetched successfully', data: brands };
        }
        const categories = await this.categoryModel.findAll({
            attributes: ['id', 'name', 'parent_id'],
            order: [['created_at', 'DESC']],
            raw: true,
        });
        const toOption = (node) => ({
            label: node.name,
            value: node.id,
            children: node.children.map(toOption),
        });
        return {
            message: 'Categories fetched successfully',
            data: buildCategoryTree(categories).map(toOption),
        };
    }
    async relatedProductSearch(search = '') {
        const term = search.trim();
        const products = await this.productModel.findAll({
            attributes: ['id', 'name'],
            where: term
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${term}%` } },
                        ...(/^\d+$/.test(term) ? [{ id: Number(term) }] : []),
                    ],
                }
                : {},
            order: [['created_at', 'DESC']],
        });
        return { message: 'Products fetched successfully', data: products };
    }
};
CommonService = __decorate([
    Injectable(),
    __param(0, InjectModel(Brand)),
    __param(1, InjectModel(Category)),
    __param(2, InjectModel(Product)),
    __metadata("design:paramtypes", [Object, Object, Object])
], CommonService);
export { CommonService };
//# sourceMappingURL=common.service.js.map