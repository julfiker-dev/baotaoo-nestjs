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
import { Op, QueryTypes } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { paginationMeta, paginationOptions } from "../../common/utils/pagination.util.js";
import { Category } from "../categories/models/category.model.js";
import { ProductVariant } from "../products/models/product-variant.model.js";
import { ProductVariationValue } from "../products/models/product-variation-value.model.js";
import { ProductVariation } from "../products/models/product-variation.model.js";
import { Product } from "../products/models/product.model.js";
import { StockStatus } from "../products/product.constants.js";
import { StockAdjustType, StockLevel, lowVariantsSql, productStockSql, } from "./inventory.constants.js";
let InventoryService = class InventoryService {
    constructor(productModel, variantModel, sequelize) {
        this.productModel = productModel;
        this.variantModel = variantModel;
        this.sequelize = sequelize;
    }
    async findAll({ page, limit, search, low_limit, level }) {
        const stock = Sequelize.literal(productStockSql('`Product`'));
        const lowVariants = Sequelize.literal(lowVariantsSql('`Product`', Number(low_limit)));
        const where = [];
        const id = productIdFrom(search);
        if (search?.trim()) {
            where.push({
                [Op.or]: [...(id ? [{ id }] : []), { name: { [Op.like]: `%${search.trim()}%` } }],
            });
        }
        if (level === StockLevel.OUT_OF_STOCK)
            where.push(Sequelize.where(stock, Op.lte, 0));
        if (level === StockLevel.LOW_STOCK) {
            where.push(Sequelize.where(stock, Op.gt, 0), Sequelize.where(stock, Op.lt, low_limit));
        }
        if (level === StockLevel.IN_STOCK)
            where.push(Sequelize.where(stock, Op.gte, low_limit));
        if (level === StockLevel.LOW_STOCK_VARIANTS)
            where.push(Sequelize.where(lowVariants, Op.gt, 0));
        const { rows, count } = await this.productModel.findAndCountAll({
            where: { [Op.and]: where },
            attributes: [
                'id',
                'name',
                'slug',
                'selling_price',
                'offer',
                'offer_price',
                'stock',
                'stock_status',
                'is_active',
                [Sequelize.literal(THUMBNAIL_SQL), 'thumbnail'],
                [lowVariants, 'low_variants'],
            ],
            include: inventoryInclude,
            distinct: true,
            ...paginationOptions(page, limit),
            order: [['id', 'DESC']],
        });
        return {
            message: 'Inventory fetched successfully',
            data: rows,
            meta: paginationMeta(page, limit, count),
        };
    }
    async summary({ search, low_limit }) {
        const id = productIdFrom(search);
        const searchSql = search?.trim() ? `AND (${id ? 'p.id = :id OR ' : ''}p.name LIKE :like)` : '';
        const [row] = await this.sequelize.query(`SELECT
         COUNT(*) AS total,
         SUM(t.stock <= 0) AS out_of_stock,
         SUM(t.stock > 0 AND t.stock < :lowLimit) AS low_stock,
         SUM(t.stock >= :lowLimit) AS in_stock,
         SUM(t.low_variants > 0) AS low_stock_variants
       FROM (
         SELECT ${productStockSql('p')} AS stock, ${lowVariantsSql('p', ':lowLimit')} AS low_variants
         FROM products p
         WHERE p.deleted_at IS NULL ${searchSql}
       ) t`, {
            type: QueryTypes.SELECT,
            replacements: { lowLimit: low_limit, id, like: `%${search?.trim() ?? ''}%` },
        });
        return {
            message: 'Inventory summary fetched successfully',
            data: {
                total: Number(row?.total ?? 0),
                out_of_stock: Number(row?.out_of_stock ?? 0),
                low_stock: Number(row?.low_stock ?? 0),
                in_stock: Number(row?.in_stock ?? 0),
                low_stock_variants: Number(row?.low_stock_variants ?? 0),
            },
        };
    }
    async adjustProduct(id, dto) {
        const product = await this.sequelize.transaction(async (transaction) => {
            const row = await this.productModel.findByPk(id, {
                attributes: ['id', 'stock', 'stock_status'],
                transaction,
                lock: transaction.LOCK.UPDATE,
            });
            if (!row)
                throw new NotFoundException('Product not found');
            return applyAdjust(row, dto, transaction);
        });
        return { message: stockMessage(dto), data: product };
    }
    async adjustVariant(id, dto) {
        const variant = await this.sequelize.transaction(async (transaction) => {
            const row = await this.variantModel.findByPk(id, {
                attributes: ['id', 'product_id', 'default_price', 'stock', 'stock_status'],
                transaction,
                lock: transaction.LOCK.UPDATE,
            });
            if (!row)
                throw new NotFoundException('Variant not found');
            if (row.default_price || row.stock == null) {
                throw new BadRequestException('This variant uses the product stock. Adjust the product instead.');
            }
            return applyAdjust(row, dto, transaction);
        });
        return { message: stockMessage(dto), data: variant };
    }
};
InventoryService = __decorate([
    Injectable(),
    __param(0, InjectModel(Product)),
    __param(1, InjectModel(ProductVariant)),
    __metadata("design:paramtypes", [Object, Object, Sequelize])
], InventoryService);
export { InventoryService };
const THUMBNAIL_SQL = '(SELECT url FROM product_images WHERE product_images.product_id = `Product`.`id` ORDER BY sort_order ASC LIMIT 1)';
const inventoryInclude = [
    {
        model: Category,
        as: 'categories',
        attributes: ['id', 'name'],
        through: { attributes: [] },
    },
    {
        model: ProductVariation,
        as: 'variations',
        attributes: ['id', 'name', 'type', 'is_required'],
        separate: true,
        order: [['sort_order', 'ASC']],
        include: [
            {
                model: ProductVariationValue,
                as: 'values',
                attributes: ['id', 'label', 'color', 'image'],
                separate: true,
                order: [['sort_order', 'ASC']],
                include: [
                    {
                        model: ProductVariant,
                        as: 'variants',
                        attributes: [
                            'id',
                            'default_price',
                            'selling_price',
                            'offer',
                            'offer_price',
                            'stock',
                            'stock_status',
                        ],
                    },
                ],
            },
        ],
    },
];
function productIdFrom(search) {
    const match = /^#?(\d+)$/.exec(search?.trim() ?? '');
    return match ? Number(match[1]) : null;
}
async function applyAdjust(row, { type, quantity }, transaction) {
    const current = row.stock ?? 0;
    if (type === StockAdjustType.REMOVE && quantity > current) {
        throw new BadRequestException(`Only ${current} in stock, can't remove ${quantity}`);
    }
    const stock = type === StockAdjustType.ADD ? current + quantity : current - quantity;
    const stock_status = stock <= 0
        ? StockStatus.OUT_OF_STOCK
        : type === StockAdjustType.ADD
            ? StockStatus.IN_STOCK
            : row.stock_status;
    return row.update({ stock, stock_status }, { transaction });
}
const stockMessage = ({ type, quantity }) => type === StockAdjustType.ADD ? `${quantity} added to stock` : `${quantity} removed from stock`;
//# sourceMappingURL=inventory.service.js.map