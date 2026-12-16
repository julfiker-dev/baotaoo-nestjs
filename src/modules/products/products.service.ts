import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import {
  Op,
  type Includeable,
  type Transaction,
  type WhereOptions,
} from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import type { ServiceResponse } from '@/common/interfaces/api-response.interface';
import {
  paginationMeta,
  paginationOptions,
} from '@/common/utils/pagination.util';
import { discountPrice, generateSlug } from '@/common/utils/slug.util';
import { Brand } from '@/modules/brands/models/brand.model';
import { Category } from '@/modules/categories/models/category.model';
import { FlashSaleService } from '@/modules/flash-sale/flash-sale.service';
import { User } from '@/modules/users/models/user.model';
import {
  StorageService,
  type UploadResult,
} from '@/shared/storage/storage.service';
import type { CreateProductDto } from './dto/create-product.dto';
import type { VariationDto } from './dto/product-variation.dto';
import type {
  QueryProductAdminDto,
  QueryProductDto,
} from './dto/query-product.dto';
import type { UpdateProductDto } from './dto/update-product.dto';
import type { UpdateSectionStatusDto } from './dto/update-section-status.dto';
import { Product } from './models/product.model';
import { ProductImage } from './models/product-image.model';
import { ProductVariant } from './models/product-variant.model';
import { ProductVariation } from './models/product-variation.model';
import { ProductVariationValue } from './models/product-variation-value.model';
import {
  GALLERY_FIELDS,
  sizeChartField,
  StockStatus,
  valueImageField,
  variantImageField,
} from './product.constants';

type UploadedFile = any;

type Uploads = {
  results: UploadResult[];
  gallery: string[];
  byField: Map<string, string>;
};

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product) private readonly productModel: typeof Product,
    @InjectModel(ProductImage) private readonly imageModel: typeof ProductImage,
    @InjectModel(ProductVariation)
    private readonly variationModel: typeof ProductVariation,
    @InjectModel(ProductVariationValue)
    private readonly valueModel: typeof ProductVariationValue,
    @InjectModel(ProductVariant)
    private readonly variantModel: typeof ProductVariant,
    @InjectModel(Category) private readonly categoryModel: typeof Category,
    private readonly sequelize: Sequelize,
    private readonly storageService: StorageService,
    private readonly flashSaleService: FlashSaleService,
  ) {}

  // ───────────────────────────── create ─────────────────────────────

  async create(
    dto: CreateProductDto,
    userId: string,
    files: UploadedFile[] = [],
  ): Promise<ServiceResponse<Product>> {
    const uploads = await this.uploadFiles(files);

    try {
      const productId = await this.sequelize.transaction(
        async (transaction) => {
          const {
            category_ids,
            related_product_ids,
            variations,
            images: _images,
            ...fields
          } = dto;

          const product = await this.productModel.create(
            {
              ...fields,
              offer_price: discountPrice(fields.selling_price, fields.offer),
              created_by: Number(userId),
            },
            { transaction },
          );
          await product.update(
            { slug: generateSlug(product.name, product.id) },
            { transaction },
          );
          await product.$set('categories', category_ids, { transaction });
          if (related_product_ids?.length) {
            await product.$set('related_products', related_product_ids, {
              transaction,
            });
          }

          await this.imageModel.bulkCreate(
            uploads.gallery.map((url, i) => ({
              product_id: product.id,
              url,
              sort_order: i,
            })),
            { transaction },
          );

          await this.saveVariations(
            product.id,
            variations ?? [],
            uploads.byField,
            transaction,
          );

          return product.id;
        },
      );

      const { data } = await this.findOneAdmin(String(productId));
      return { message: 'Product created successfully', data };
    } catch (error) {
      void this.removeFiles(uploads.results.map((file) => file.key));
      throw error;
    }
  }

  // ───────────────────────────── list ─────────────────────────────
  async findAllPublic(query: QueryProductDto) {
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

  async findOnePublic(idOrSlug: string) {
    const product = await this.productModel.findOne({
      where: { ...this.idOrSlugWhere(idOrSlug), is_active: true },
      attributes: { exclude: ['purchase_price', 'created_by'] },
      include: detailsInclude(false),
    });
    if (!product) throw new NotFoundException('Product not found');
    const [data] = await this.flashSaleService.apply([product.toJSON()]);
    return {
      message: 'Product fetched successfully',
      data,
    };
  }

  async findAllAdmin(query: QueryProductAdminDto) {
    const { page, limit, search, status, section_status } = query;

    const where: any = {};
    if (section_status) where.section_status = section_status;

    if (search?.trim()) {
      const id = /^#?(\d+)$/.exec(search.trim())?.[1];
      where[Op.or] = [
        ...(id ? [{ id: Number(id) }] : []),
        { name: { [Op.like]: `%${search.trim()}%` } },
      ];
    } else if (status === 'active') {
      where.is_active = true;
    } else if (status === 'inactive') {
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

  async findOneAdmin(idOrSlug: string) {
    const product = await this.productModel.findOne({
      where: this.idOrSlugWhere(idOrSlug),
      include: detailsInclude(true),
    });
    if (!product) throw new NotFoundException('Product not found');
    return {
      message: 'Product fetched successfully',
      data: product,
    };
  }

  // ───────────────────────────── update ─────────────────────────────

  async update(id: number, dto: UpdateProductDto, files: UploadedFile[] = []) {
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
    if (!product) throw new NotFoundException('Product not found');

    const {
      category_ids,
      related_product_ids,
      variations,
      remove_image_ids,
      image_order,
      images: _images,
      ...fields
    } = dto;
    const uploads = await this.uploadFiles(files);
    const replaced: string[] = []; // old file urls that may no longer be used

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

        replaced.push(
          ...(await this.updateGallery(
            product,
            uploads.gallery,
            remove_image_ids,
            image_order,
            transaction,
          )),
        );

        if (variations) {
          replaced.push(...this.variationFiles(product));
          await this.variantModel.destroy({
            where: { product_id: product.id },
            transaction,
          });
          // values are removed by ON DELETE CASCADE
          await this.variationModel.destroy({
            where: { product_id: product.id },
            transaction,
          });
          await this.saveVariations(
            product.id,
            variations,
            uploads.byField,
            transaction,
          );
        }
      });
    } catch (error) {
      void this.removeFiles(uploads.results.map((file) => file.key));
      throw error;
    }

    // old files that were not sent back to keep → removed
    const { data } = await this.findOneAdmin(String(product.id));
    const stillUsed = new Set(this.collectImageUrls(data));
    void this.removeFiles(replaced.filter((url) => !stillUsed.has(url)));

    return { message: 'Product updated successfully', data };
  }

  // ───────────────────────────── update helpers ─────────────────────────────

  /** Sent fields + new slug (name changed) + new offer price (price/discount changed). */
  private updatedFields(
    product: Product,
    fields: Omit<
      UpdateProductDto,
      | 'category_ids'
      | 'related_product_ids'
      | 'variations'
      | 'remove_image_ids'
      | 'image_order'
      | 'images'
    >,
  ) {
    const priceChanged =
      fields.selling_price !== undefined || fields.offer !== undefined;
    const nameChanged = !!fields.name && fields.name !== product.name;

    return {
      ...fields,
      ...(priceChanged && {
        offer_price: discountPrice(
          fields.selling_price ?? product.selling_price,
          fields.offer !== undefined ? fields.offer : product.offer,
        ),
      }),
      ...(nameChanged && { slug: generateSlug(fields.name!, product.id) }),
    };
  }

  /**
   * Gallery: remove → reorder (`image_order`) → add new uploads at the end.
   * Returns the urls of the removed images.
   */
  private async updateGallery(
    product: Product,
    newUrls: string[],
    removeIds: number[] = [],
    order: number[] = [],
    transaction: Transaction,
  ): Promise<string[]> {
    const images = product.images ?? [];
    const removed = images.filter((img) => removeIds.includes(img.id));
    const rank = (img: ProductImage) => {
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
    await this.imageModel.bulkCreate(
      newUrls.map((url, i) => ({
        product_id: product.id,
        url,
        sort_order: kept.length + i,
      })),
      { transaction },
    );

    return removed.map((img) => img.url);
  }

  /** Every file used by the current variations (size charts, value + variant images). */
  private variationFiles(product: Product): string[] {
    return [
      ...(product.variations ?? []).flatMap((variation) => [
        variation.size_chart,
        ...(variation.values ?? []).map((value) => value.image),
      ]),
      ...(product.variants ?? []).map((variant) => variant.image),
    ].filter((url): url is string => !!url);
  }

  /** Move a product into a homepage section (`all` = no section). */
  async updateSectionStatus(id: number, dto: UpdateSectionStatusDto) {
    const product = await this.productModel.findByPk(id, {
      attributes: ['id', 'name', 'section_status'],
    });
    if (!product) throw new NotFoundException('Product not found');
    await product.update({ section_status: dto.section_status });
    return { message: 'Section status updated successfully', data: product };
  }

  // ───────────────────────────── delete ─────────────────────────────

  async remove(id: number) {
    const { data: product } = await this.findOneAdmin(String(id));
    const files = this.collectImageUrls(product);

    // images, variations, values, variants → removed by ON DELETE CASCADE
    await product.destroy({ force: true });
    void this.removeFiles(files);

    return { message: 'Product deleted successfully', data: null };
  }

  // ───────────────────────────── helpers ─────────────────────────────

  private async uploadFiles(files: UploadedFile[]): Promise<Uploads> {
    const results = await Promise.all(
      files.map((file) => this.storageService.upload('products', file)),
    );
    const gallery: string[] = [];
    const byField = new Map<string, string>();
    files.forEach((file, i) => {
      if (GALLERY_FIELDS.includes(file.fieldname)) gallery.push(results[i].url);
      else byField.set(file.fieldname, results[i].url);
    });
    return { results, gallery, byField };
  }

  private removeFiles(keysOrUrls: string[]) {
    return Promise.all(
      keysOrUrls.map((key) => this.storageService.remove(key)),
    );
  }

  private async saveVariations(
    productId: number,
    variations: VariationDto[],
    files: Map<string, string>,
    transaction: Transaction,
  ) {
    for (const [v, variation] of variations.entries()) {
      const row = await this.variationModel.create(
        {
          product_id: productId,
          name: variation.name,
          type: variation.type,
          is_required: variation.is_required ?? false,
          size_chart:
            files.get(sizeChartField(v)) ?? variation.size_chart ?? null,
          sort_order: v,
        },
        { transaction },
      );

      for (const [j, { variants, ...value }] of variation.values.entries()) {
        const valueRow = await this.valueModel.create(
          {
            variation_id: row.id,
            label: value.label,
            color: value.color ?? null,
            image: files.get(valueImageField(v, j)) ?? value.image ?? null,
            sort_order: j,
          },
          { transaction },
        );
        if (!variants) continue;

        const { image, ...variant } = variants;
        await this.variantModel.create(
          {
            ...variant,
            product_id: productId,
            variation_value_id: valueRow.id,
            offer_price: discountPrice(variant.selling_price, variant.offer),
            image: files.get(variantImageField(v, j)) ?? image ?? null,
            // "Default Price" on → price + stock come from the main product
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
          },
          { transaction },
        );
      }
    }
  }

  private collectImageUrls(product: Product): string[] {
    return [
      ...(product.images ?? []).map((img) => img.url),
      ...(product.variations ?? []).flatMap((v) => [
        v.size_chart,
        ...(v.values ?? []).flatMap((val) => [val.image, val.variants?.image]),
      ]),
    ].filter((url): url is string => !!url);
  }

  private idOrSlugWhere(idOrSlug: string): WhereOptions {
    return /^\d+$/.test(idOrSlug)
      ? { id: Number(idOrSlug) }
      : { slug: idOrSlug };
  }

  private async buildWhere(query: QueryProductDto): Promise<WhereOptions[]> {
    const { search, category, brand, min_price, max_price, section_status } = query;
    const where: WhereOptions[] = [];

    if (search) where.push({ name: { [Op.like]: `%${search}%` } });
    if (brand) where.push({ brand_id: brand });
    if (section_status) where.push({ section_status });

    // price the customer sees: offer_price when there is an offer, else selling_price
    if (min_price !== undefined) {
      where.push(Sequelize.where(shownPrice, Op.gte, min_price));
    }
    if (max_price !== undefined) {
      where.push(Sequelize.where(shownPrice, Op.lte, max_price));
    }

    // category + all its subcategories
    if (category) {
      const ids = await this.categoryWithChildren(category);
      where.push({
        id: {
          [Op.in]: Sequelize.literal(
            `(SELECT product_id FROM product_categories WHERE category_id IN (${ids.join(',')}))`,
          ),
        },
      });
    }

    return where;
  }

  private async categoryWithChildren(categoryId: number): Promise<number[]> {
    const rows = (await this.categoryModel.findAll({
      attributes: ['id', 'parent_id'],
      raw: true,
    })) as unknown as { id: number; parent_id: number | null }[];

    // main category → all levels of subcategories under it
    const ids = [Number(categoryId)];
    for (let i = 0; i < ids.length; i++) {
      rows.forEach(
        (row) =>
          Number(row.parent_id) === ids[i] &&
          !ids.includes(Number(row.id)) &&
          ids.push(Number(row.id)),
      );
    }
    return ids;
  }

  /** Pagination, newest first. */
  private listOptions({ page, limit }: QueryProductDto) {
    return paginationOptions(page, limit);
  }
}

// utils the function
const shownPrice = Sequelize.fn(
  'COALESCE',
  Sequelize.col('Product.offer_price'),
  Sequelize.col('Product.selling_price'),
);

const thumbnail = Sequelize.literal(
  '(SELECT url FROM product_images WHERE product_images.product_id = Product.id ORDER BY sort_order ASC LIMIT 1)',
);

const brand_include: Includeable = {
  model: Brand,
  as: 'brand',
  attributes: ['id', 'name', 'slug', 'logo'],
};

const category_include: Includeable = {
  model: Category,
  as: 'categories',
  attributes: ['id', 'name', 'slug'],
  through: { attributes: [] },
};
const image_include: Includeable = {
  model: ProductImage,
  as: 'images',
  attributes: ['id', 'url', 'sort_order'],
  separate: true,
  order: [['sort_order', 'ASC']],
};

const creator_include: Includeable = {
  model: User,
  as: 'creator',
  attributes: ['id', 'name', 'email', 'avatar', 'role'],
};

const detailsInclude = (admin: boolean): Includeable[] => [
  brand_include,
  category_include,
  {
    model: Product,
    as: 'related_products',
    // enough to render a product card on the storefront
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
