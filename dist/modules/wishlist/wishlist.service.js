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
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Category } from "../categories/models/category.model.js";
import { FlashSaleService } from "../flash-sale/flash-sale.service.js";
import { Product } from "../products/models/product.model.js";
import { ProductImage } from "../products/models/product-image.model.js";
import { Wishlist } from "./models/wishlist.model.js";
let WishlistService = class WishlistService {
    constructor(wishlistModel, productModel, flashSaleService) {
        this.wishlistModel = wishlistModel;
        this.productModel = productModel;
        this.flashSaleService = flashSaleService;
        this.productAttributes = {
            exclude: ['purchase_price', 'created_by'],
        };
        this.productInclude = [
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
        ];
    }
    async findAll(userId) {
        const items = await this.wishlistModel.findAll({
            where: { user_id: userId },
            include: [
                {
                    model: Product,
                    as: 'product',
                    attributes: this.productAttributes,
                    include: this.productInclude,
                },
            ],
            order: [['created_at', 'DESC']],
        });
        const data = items.map((item) => item.toJSON());
        await this.flashSaleService.apply(data.map((item) => item.product).filter(Boolean));
        return { message: 'Wishlist fetched successfully', data };
    }
    async findGuest({ product_ids }) {
        const products = await this.productModel.findAll({
            where: { id: product_ids },
            attributes: this.productAttributes,
            include: this.productInclude,
        });
        const data = await this.flashSaleService.apply(products.map((p) => p.toJSON()));
        return { message: 'Wishlist fetched successfully', data };
    }
    async toggle(userId, { product_id }) {
        const existing = await this.wishlistModel.findOne({
            where: { user_id: userId, product_id },
        });
        if (existing) {
            await existing.destroy();
            return {
                message: 'Removed from wishlist',
                data: { product_id, wishlisted: false },
            };
        }
        const product = await this.productModel.findByPk(product_id);
        if (!product)
            throw new NotFoundException('Product not found');
        await this.wishlistModel.create({ user_id: userId, product_id });
        return {
            message: 'Added to wishlist',
            data: { product_id, wishlisted: true },
        };
    }
};
WishlistService = __decorate([
    Injectable(),
    __param(0, InjectModel(Wishlist)),
    __param(1, InjectModel(Product)),
    __metadata("design:paramtypes", [Object, Object, FlashSaleService])
], WishlistService);
export { WishlistService };
//# sourceMappingURL=wishlist.service.js.map