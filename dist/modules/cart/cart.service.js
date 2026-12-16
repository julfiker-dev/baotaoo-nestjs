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
import { Sequelize } from 'sequelize-typescript';
import { discountPrice } from "../../common/utils/slug.util.js";
import { Category } from "../categories/models/category.model.js";
import { FlashSaleService } from "../flash-sale/flash-sale.service.js";
import { ProductVariant } from "../products/models/product-variant.model.js";
import { ProductVariationValue } from "../products/models/product-variation-value.model.js";
import { ProductVariation } from "../products/models/product-variation.model.js";
import { Product } from "../products/models/product.model.js";
import { StockStatus } from "../products/product.constants.js";
import { Cart } from "./models/cart.model.js";
let CartService = class CartService {
    constructor(cartModel, productModel, variantModel, flashSaleService) {
        this.cartModel = cartModel;
        this.productModel = productModel;
        this.variantModel = variantModel;
        this.flashSaleService = flashSaleService;
    }
    async findAll(userId) {
        const rows = await this.cartModel.findAll({
            where: { user_id: userId },
            include: [
                {
                    model: Product,
                    as: 'product',
                    required: true,
                    where: { is_active: true },
                    attributes: productAttributes('product'),
                    include: productInclude,
                },
            ],
            order: [['created_at', 'DESC']],
        });
        const sale = await this.flashSaleService.running(rows.map((row) => row.product_id));
        const data = rows.map((row) => toLine(row.product, toIds(row.value_ids), row.quantity, sale, row.id));
        return { message: 'Cart fetched successfully', data };
    }
    async findGuest({ items }) {
        for (const { product_id, value_ids = [], quantity } of items) {
            await this.assertStock(product_id, value_ids, quantity, true);
        }
        const products = await this.productModel.findAll({
            where: { id: items.map((i) => i.product_id), is_active: true },
            attributes: productAttributes('Product'),
            include: productInclude,
        });
        const sale = await this.flashSaleService.running(products.map((p) => p.id));
        const data = items.flatMap(({ product_id, value_ids = [], quantity }) => {
            const product = products.find((p) => p.id === product_id);
            return product ? [toLine(product, value_ids, quantity, sale)] : [];
        });
        return { message: 'Cart fetched successfully', data };
    }
    async add(userId, { product_id, value_ids = [], quantity }) {
        const product = await this.productModel.findByPk(product_id, {
            attributes: ['id'],
            include: productInclude.slice(1),
        });
        if (!product)
            throw new NotFoundException('Product not found');
        const validIds = (product.variations ?? []).flatMap((v) => (v.values ?? []).map((x) => x.id));
        if (value_ids.some((id) => !validIds.includes(id))) {
            throw new BadRequestException('Invalid variation for this product');
        }
        const missing = (product.variations ?? []).find((v) => v.is_required && !(v.values ?? []).some((x) => value_ids.includes(x.id)));
        if (missing)
            throw new BadRequestException(`Please select ${missing.name}`);
        const key = toKey(value_ids);
        const existing = await this.cartModel.findOne({
            where: { user_id: userId, product_id, value_ids: key },
        });
        await this.assertStock(product_id, value_ids, (existing?.quantity ?? 0) + quantity);
        if (existing) {
            await existing.update({ quantity: existing.quantity + quantity });
            return { message: 'Cart updated', data: existing };
        }
        const item = await this.cartModel.create({ user_id: userId, product_id, value_ids: key, quantity });
        return { message: 'Added to cart', data: item };
    }
    async updateQuantity(userId, id, { quantity }) {
        const item = await this.cartModel.findOne({ where: { id, user_id: userId } });
        if (!item)
            throw new NotFoundException('Item is not in the cart');
        await this.assertStock(item.product_id, toIds(item.value_ids), quantity);
        await item.update({ quantity });
        return { message: 'Cart updated', data: item };
    }
    async remove(userId, id) {
        const deleted = await this.cartModel.destroy({ where: { id, user_id: userId } });
        if (!deleted)
            throw new NotFoundException('Item is not in the cart');
        return { message: 'Removed from cart', data: null };
    }
    async clear(userId) {
        await this.cartModel.destroy({ where: { user_id: userId } });
        return { message: 'Cart cleared', data: null };
    }
    async assertStock(productId, valueIds, quantity, skipMissing = false) {
        const product = await this.productModel.findByPk(productId, {
            attributes: ['id', 'name', 'stock', 'stock_status'],
        });
        if (!product) {
            if (skipMissing)
                return;
            throw new NotFoundException('Product not found');
        }
        checkStock(product.name, product, quantity);
        if (!valueIds.length)
            return;
        const variants = await this.variantModel.findAll({
            where: { product_id: productId, variation_value_id: valueIds, stock: { [Op.ne]: null } },
            attributes: ['stock', 'stock_status'],
        });
        for (const variant of variants)
            checkStock(`${product.name} (selected option)`, variant, quantity);
    }
};
CartService = __decorate([
    Injectable(),
    __param(0, InjectModel(Cart)),
    __param(1, InjectModel(Product)),
    __param(2, InjectModel(ProductVariant)),
    __metadata("design:paramtypes", [Object, Object, Object, FlashSaleService])
], CartService);
export { CartService };
function checkStock(name, row, quantity) {
    const stock = row.stock ?? 0;
    if (row.stock_status === StockStatus.OUT_OF_STOCK || stock <= 0) {
        throw new BadRequestException(`${name} is out of stock`);
    }
    if (stock < quantity)
        throw new BadRequestException(`Only ${stock} left of ${name}`);
}
const toKey = (ids) => [...new Set(ids)].sort((a, b) => a - b).join(',');
const toIds = (key) => (key ? key.split(',').map(Number) : []);
function toLine(product, valueIds, quantity, sale, id) {
    const { variations = [], ...info } = product.toJSON();
    const chosen = variations.flatMap((variation) => {
        const value = variation.values.find((x) => valueIds.includes(x.id));
        return value ? [{ variation, value }] : [];
    });
    const priced = chosen.findLast((c) => c.value.variants?.selling_price != null)?.value.variants ?? info;
    const image = chosen.map((c) => c.value.variants?.image ?? c.value.image).findLast(Boolean) ?? info.thumbnail;
    const flashOffer = sale?.offers.get(Number(info.id)) ?? null;
    return {
        id: id ?? null,
        key: `${info.id}:${toKey(valueIds)}`,
        product_id: info.id,
        value_ids: valueIds,
        quantity,
        options: chosen.map((c) => ({ name: c.variation.name, label: c.value.label })),
        selling_price: priced.selling_price,
        offer_price: flashOffer
            ? Number(discountPrice(priced.selling_price, flashOffer))
            : priced.offer_price,
        offer: flashOffer ?? priced.offer,
        flash_offer: flashOffer,
        image,
        product: info,
    };
}
const productAttributes = (table) => [
    'id',
    'name',
    'slug',
    'selling_price',
    'offer_price',
    'offer',
    'stock',
    'stock_status',
    [
        Sequelize.literal(`(SELECT url FROM product_images WHERE product_images.product_id = ${table}.id ORDER BY sort_order ASC LIMIT 1)`),
        'thumbnail',
    ],
];
const productInclude = [
    {
        model: Category,
        as: 'categories',
        attributes: ['id', 'name', 'slug'],
        through: { attributes: [] },
    },
    {
        model: ProductVariation,
        as: 'variations',
        attributes: ['id', 'name', 'is_required'],
        separate: true,
        order: [['sort_order', 'ASC']],
        include: [
            {
                model: ProductVariationValue,
                as: 'values',
                attributes: ['id', 'label', 'image'],
                separate: true,
                include: [
                    {
                        model: ProductVariant,
                        as: 'variants',
                        attributes: ['selling_price', 'offer_price', 'offer', 'image'],
                    },
                ],
            },
        ],
    },
];
//# sourceMappingURL=cart.service.js.map