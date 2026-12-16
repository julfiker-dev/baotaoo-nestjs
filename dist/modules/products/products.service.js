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
import { Op, } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { paginationMeta, paginationOptions, } from "../../common/utils/pagination.util.js";
import { discountPrice, generateSlug } from "../../common/utils/slug.util.js";
import { Brand } from "../brands/models/brand.model.js";
import { Category } from "../categories/models/category.model.js";
import { FlashSaleService } from "../flash-sale/flash-sale.service.js";
import { User } from "../users/models/user.model.js";
import { StorageService, } from "../../shared/storage/storage.service.js";
import { Product } from "./models/product.model.js";
import { ProductImage } from "./models/product-image.model.js";
import { ProductVariant } from "./models/product-variant.model.js";
import { ProductVariation } from "./models/product-variation.model.js";
import { ProductVariationValue } from "./models/product-variation-value.model.js";
import { GALLERY_FIELDS, sizeChartField, StockStatus, valueImageField, variantImageField, } from "./product.constants.js";
let ProductsService = class ProductsService {
    constructor(productModel, imageModel, variationModel, valueModel, variantModel, categoryModel, sequelize, storageService, flashSaleService) {
        this.productModel = productModel;
        this.imageModel = imageModel;
        this.variationModel = variationModel;
        this.valueModel = valueModel;
        this.variantModel = variantModel;
        this.categoryModel = categoryModel;
        this.sequelize = sequelize;
        this.storageService = storageService;
        this.flashSaleService = flashSaleService;
    }
    async create(dto, userId, files = []) {
        const uploads = await this.uploadFiles(files);
        try {
            const productId = await this.sequelize.transaction(async (transaction) => {
                const { category_ids, related_product_ids, variations, images: _images, ...fields } = dto;
                const product = await this.productModel.create({
                    ...fields,
                    offer_price: discountPrice(fields.selling_price, fields.offer),
                    created_by: Number(userId),
                }, { transaction });
                await product.update({ slug: generateSlug(product.name, product.id) }, { transaction });
                await product.$set('categories', category_ids, { transaction });
                if (related_product_ids?.length) {
                    await product.$set('related_products', related_product_ids, {
                        transaction,
                    });
                }
                await this.imageModel.bulkCreate(uploads.gallery.map((url, i) => ({
                    product_id: product.id,
                    url,
                    sort_order: i,
                })), { transaction });
                await this.saveVariations(product.id, variations ?? [], uploads.byField, transaction);
                return product.id;
            });
            const { data } = await this.findOneAdmin(String(productId));
            return { message: 'Product created successfully', data };
        }
        catch (error) {
            void this.removeFiles(uploads.results.map((file) => file.key));
            throw error;
        }
    }
    async findAllPublic(query) {
        const where = await this.buildWhere(query);
        where.push({ is_active: true });
        const { rows, count } = await this.productModel.findAndCountAll({
            where: { [Op.and]: where },
            attributes: {
                exclude: ['purchase_price', 'created_by'],
            },
            include: [brand_include, category_include, image_include],
            distinct: true,
            ...this.listOptions(query),
        });
        return {
            message: 'Products fetched successfully',
            data: rows,
            meta: paginationMeta(query.page, query.limit, count),
        };
    }
    async findOnePublic(idOrSlug) {
        const product = await this.productModel.findOne({
            where: { ...this.idOrSlugWhere(idOrSlug), is_active: true },
            attributes: { exclude: ['purchase_price', 'created_by'] },
            include: detailsInclude(false),
        });
        if (!product)
            throw new NotFoundException('Product not found');
        const [data] = await this.flashSaleService.apply([product.toJSON()]);
        return {
            message: 'Product fetched successfully',
            data,
        };
    }
    async findAllAdmin(query) {
        const { page, limit, search, status, section_status } = query;
        const where = {};
        if (section_status)
            where.section_status = section_status;
        if (search?.trim()) {
            const id = /^#?(\d+)$/.exec(search.trim())?.[1];
            where[Op.or] = [
                ...(id ? [{ id: Number(id) }] : []),
                { name: { [Op.like]: `%${search.trim()}%` } },
            ];
        }
        else if (status === 'active') {
            where.is_active = true;
        }
        else if (status === 'inactive') {
            where.is_active = false;
        }
        const { rows, count } = await this.productModel.findAndCountAll({
            where: { [Op.and]: where },
            attributes: {
                exclude: ['description', 'short_description'],
                include: [[thumbnail, 'thumbnail']],
            },
            include: [brand_include, category_include, creator_include],
            ...paginationOptions(page, limit),
            distinct: true,
        });
        return {
            message: 'Products fetched successfully',
            data: rows,
            meta: paginationMeta(query.page, query.limit, count),
        };
    }
    async findOneAdmin(idOrSlug) {
        const product = await this.productModel.findOne({
            where: this.idOrSlugWhere(idOrSlug),
            include: detailsInclude(true),
        });
        if (!product)
            throw new NotFoundException('Product not found');
        return {
            message: 'Product fetched successfully',
            data: product,
        };
    }
    async update(id, dto, files = []) {
        const product = await this.productModel.findByPk(id, {
            include: [
                { model: ProductImage, as: 'images' },
                {
                    model: ProductVariation,
                    as: 'variations',
                    include: [{ model: ProductVariationValue, as: 'values' }],
                },
                { model: ProductVariant, as: 'variants' },
            ],
        });
        if (!product)
            throw new NotFoundException('Product not found');
        const { category_ids, related_product_ids, variations, remove_image_ids, image_order, images: _images, ...fields } = dto;
        const uploads = await this.uploadFiles(files);
        const replaced = [];
        try {
            await this.sequelize.transaction(async (transaction) => {
                await product.update(this.updatedFields(product, fields), {
                    transaction,
                });
                if (category_ids) {
                    await product.$set('categories', category_ids, { transaction });
                }
                if (related_product_ids) {
                    await product.$set('related_products', related_product_ids, {
                        transaction,
                    });
                }
                replaced.push(...(await this.updateGallery(product, uploads.gallery, remove_image_ids, image_order, transaction)));
                if (variations) {
                    replaced.push(...this.variationFiles(product));
                    await this.variantModel.destroy({
                        where: { product_id: product.id },
                        transaction,
                    });
                    await this.variationModel.destroy({
                        where: { product_id: product.id },
                        transaction,
                    });
                    await this.saveVariations(product.id, variations, uploads.byField, transaction);
                }
            });
        }
        catch (error) {
            void this.removeFiles(uploads.results.map((file) => file.key));
            throw error;
        }
        const { data } = await this.findOneAdmin(String(product.id));
        const stillUsed = new Set(this.collectImageUrls(data));
        void this.removeFiles(replaced.filter((url) => !stillUsed.has(url)));
        return { message: 'Product updated successfully', data };
    }
    updatedFields(product, fields) {
        const priceChanged = fields.selling_price !== undefined || fields.offer !== undefined;
        const nameChanged = !!fields.name && fields.name !== product.name;
        return {
            ...fields,
            ...(priceChanged && {
                offer_price: discountPrice(fields.selling_price ?? product.selling_price, fields.offer !== undefined ? fields.offer : product.offer),
            }),
            ...(nameChanged && { slug: generateSlug(fields.name, product.id) }),
        };
    }
    async updateGallery(product, newUrls, removeIds = [], order = [], transaction) {
        const images = product.images ?? [];
        const removed = images.filter((img) => removeIds.includes(img.id));
        const rank = (img) => {
            const i = order.indexOf(img.id);
            return i === -1 ? Number.MAX_SAFE_INTEGER : i;
        };
        const kept = images
            .filter((img) => !removeIds.includes(img.id))
            .sort((a, b) => rank(a) - rank(b) || a.sort_order - b.sort_order);
        if (removed.length) {
            await this.imageModel.destroy({
                where: { id: removed.map((img) => img.id) },
                transaction,
            });
        }
        for (const [i, img] of kept.entries()) {
            if (img.sort_order !== i) {
                await img.update({ sort_order: i }, { transaction });
            }
        }
        await this.imageModel.bulkCreate(newUrls.map((url, i) => ({
            product_id: product.id,
            url,
            sort_order: kept.length + i,
        })), { transaction });
        return removed.map((img) => img.url);
    }
    variationFiles(product) {
        return [
            ...(product.variations ?? []).flatMap((variation) => [
                variation.size_chart,
                ...(variation.values ?? []).map((value) => value.image),
            ]),
            ...(product.variants ?? []).map((variant) => variant.image),
        ].filter((url) => !!url);
    }
    async updateSectionStatus(id, dto) {
        const product = await this.productModel.findByPk(id, {
            attributes: ['id', 'name', 'section_status'],
        });
        if (!product)
            throw new NotFoundException('Product not found');
        await product.update({ section_status: dto.section_status });
        return { message: 'Section status updated successfully', data: product };
    }
    async remove(id) {
        const { data: product } = await this.findOneAdmin(String(id));
        const files = this.collectImageUrls(product);
        await product.destroy({ force: true });
        void this.removeFiles(files);
        return { message: 'Product deleted successfully', data: null };
    }
    async uploadFiles(files) {
        const results = await Promise.all(files.map((file) => this.storageService.upload('products', file)));
        const gallery = [];
        const byField = new Map();
        files.forEach((file, i) => {
            if (GALLERY_FIELDS.includes(file.fieldname))
                gallery.push(results[i].url);
            else
                byField.set(file.fieldname, results[i].url);
        });
        return { results, gallery, byField };
    }
    removeFiles(keysOrUrls) {
        return Promise.all(keysOrUrls.map((key) => this.storageService.remove(key)));
    }
    async saveVariations(productId, variations, files, transaction) {
        for (const [v, variation] of variations.entries()) {
            const row = await this.variationModel.create({
                product_id: productId,
                name: variation.name,
                type: variation.type,
                is_required: variation.is_required ?? false,
                size_chart: files.get(sizeChartField(v)) ?? variation.size_chart ?? null,
                sort_order: v,
            }, { transaction });
            for (const [j, { variants, ...value }] of variation.values.entries()) {
                const valueRow = await this.valueModel.create({
                    variation_id: row.id,
                    label: value.label,
                    color: value.color ?? null,
                    image: files.get(valueImageField(v, j)) ?? value.image ?? null,
                    sort_order: j,
                }, { transaction });
                if (!variants)
                    continue;
                const { image, ...variant } = variants;
                await this.variantModel.create({
                    ...variant,
                    product_id: productId,
                    variation_value_id: valueRow.id,
                    offer_price: discountPrice(variant.selling_price, variant.offer),
                    image: files.get(variantImageField(v, j)) ?? image ?? null,
                    ...(variant.default_price
                        ? {
                            purchase_price: null,
                            selling_price: null,
                            offer: null,
                            offer_price: null,
                            stock: null,
                            stock_status: null,
                        }
                        : {
                            stock: variant.stock ?? 0,
                            stock_status: variant.stock_status ?? StockStatus.IN_STOCK,
                        }),
                }, { transaction });
            }
        }
    }
    collectImageUrls(product) {
        return [
            ...(product.images ?? []).map((img) => img.url),
            ...(product.variations ?? []).flatMap((v) => [
                v.size_chart,
                ...(v.values ?? []).flatMap((val) => [val.image, val.variants?.image]),
            ]),
        ].filter((url) => !!url);
    }
    idOrSlugWhere(idOrSlug) {
        return /^\d+$/.test(idOrSlug)
            ? { id: Number(idOrSlug) }
            : { slug: idOrSlug };
    }
    async buildWhere(query) {
        const { search, category, brand, min_price, max_price, section_status } = query;
        const where = [];
        if (search)
            where.push({ name: { [Op.like]: `%${search}%` } });
        if (brand)
            where.push({ brand_id: brand });
        if (section_status)
            where.push({ section_status });
        if (min_price !== undefined) {
            where.push(Sequelize.where(shownPrice, Op.gte, min_price));
        }
        if (max_price !== undefined) {
            where.push(Sequelize.where(shownPrice, Op.lte, max_price));
        }
        if (category) {
            const ids = await this.categoryWithChildren(category);
            where.push({
                id: {
                    [Op.in]: Sequelize.literal(`(SELECT product_id FROM product_categories WHERE category_id IN (${ids.join(',')}))`),
                },
            });
        }
        return where;
    }
    async categoryWithChildren(categoryId) {
        const rows = (await this.categoryModel.findAll({
            attributes: ['id', 'parent_id'],
            raw: true,
        }));
        const ids = [Number(categoryId)];
        for (let i = 0; i < ids.length; i++) {
            rows.forEach((row) => Number(row.parent_id) === ids[i] &&
                !ids.includes(Number(row.id)) &&
                ids.push(Number(row.id)));
        }
        return ids;
    }
    listOptions({ page, limit }) {
        return paginationOptions(page, limit);
    }
};
ProductsService = __decorate([
    Injectable(),
    __param(0, InjectModel(Product)),
    __param(1, InjectModel(ProductImage)),
    __param(2, InjectModel(ProductVariation)),
    __param(3, InjectModel(ProductVariationValue)),
    __param(4, InjectModel(ProductVariant)),
    __param(5, InjectModel(Category)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, Object, Sequelize,
        StorageService,
        FlashSaleService])
], ProductsService);
export { ProductsService };
const shownPrice = Sequelize.fn('COALESCE', Sequelize.col('Product.offer_price'), Sequelize.col('Product.selling_price'));
const thumbnail = Sequelize.literal('(SELECT url FROM product_images WHERE product_images.product_id = Product.id ORDER BY sort_order ASC LIMIT 1)');
const brand_include = {
    model: Brand,
    as: 'brand',
    attributes: ['id', 'name', 'slug', 'logo'],
};
const category_include = {
    model: Category,
    as: 'categories',
    attributes: ['id', 'name', 'slug'],
    through: { attributes: [] },
};
const image_include = {
    model: ProductImage,
    as: 'images',
    attributes: ['id', 'url', 'sort_order'],
    separate: true,
    order: [['sort_order', 'ASC']],
};
const creator_include = {
    model: User,
    as: 'creator',
    attributes: ['id', 'name', 'email', 'avatar', 'role'],
};
const detailsInclude = (admin) => [
    brand_include,
    category_include,
    {
        model: Product,
        as: 'related_products',
        attributes: [
            'id',
            'name',
            'slug',
            'selling_price',
            'offer_price',
            'offer',
            'stock',
            'stock_status',
        ],
        through: { attributes: [] },
        ...(admin ? {} : { where: { is_active: true }, required: false }),
        include: [
            {
                model: ProductImage,
                as: 'images',
                attributes: ['id', 'url', 'sort_order'],
            },
            category_include,
        ],
    },
    ...(admin ? [creator_include] : []),
    {
        model: ProductImage,
        as: 'images',
        attributes: ['id', 'url', 'sort_order'],
        separate: true,
        order: [['sort_order', 'ASC']],
    },
    {
        model: ProductVariation,
        as: 'variations',
        attributes: { exclude: ['product_id', 'created_at', 'updated_at'] },
        separate: true,
        order: [['sort_order', 'ASC']],
        include: [
            {
                model: ProductVariationValue,
                as: 'values',
                attributes: { exclude: ['variation_id', 'created_at', 'updated_at'] },
                separate: true,
                order: [['sort_order', 'ASC']],
                include: [
                    {
                        model: ProductVariant,
                        as: 'variants',
                        attributes: {
                            exclude: [
                                'variation_value_id',
                                'created_at',
                                'updated_at',
                                ...(admin ? [] : ['purchase_price']),
                            ],
                        },
                    },
                ],
            },
        ],
    },
];
//# sourceMappingURL=products.service.js.map