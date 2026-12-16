import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op, QueryTypes, type Includeable, type Transaction, type WhereOptions } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { paginationMeta, paginationOptions } from '@/common/utils/pagination.util';
import { Category } from '@/modules/categories/models/category.model';
import { ProductVariant } from '@/modules/products/models/product-variant.model';
import { ProductVariationValue } from '@/modules/products/models/product-variation-value.model';
import { ProductVariation } from '@/modules/products/models/product-variation.model';
import { Product } from '@/modules/products/models/product.model';
import { StockStatus } from '@/modules/products/product.constants';
import type { AdjustStockDto } from './dto/adjust-stock.dto';
import type { InventoryFilterDto, QueryInventoryDto } from './dto/query-inventory.dto';
import {
  StockAdjustType,
  StockLevel,
  lowVariantsSql,
  productStockSql,
} from './inventory.constants';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(Product) private readonly productModel: typeof Product,
    @InjectModel(ProductVariant) private readonly variantModel: typeof ProductVariant,
    private readonly sequelize: Sequelize,
  ) {}

  // ───────────── list ─────────────

  /** Products with price + stock, and their variations → values → variants (price + stock). */
  async findAll({ page, limit, search, low_limit, level }: QueryInventoryDto) {
    const stock = Sequelize.literal(productStockSql('`Product`'));
    // low_limit is a validated integer → safe inside the SQL
    const lowVariants = Sequelize.literal(lowVariantsSql('`Product`', Number(low_limit)));
    const where: WhereOptions[] = [];

    const id = productIdFrom(search);
    if (search?.trim()) {
      where.push({
        [Op.or]: [...(id ? [{ id }] : []), { name: { [Op.like]: `%${search.trim()}%` } }],
      });
    }
    if (level === StockLevel.OUT_OF_STOCK) where.push(Sequelize.where(stock, Op.lte, 0));
    if (level === StockLevel.LOW_STOCK) {
      where.push(Sequelize.where(stock, Op.gt, 0), Sequelize.where(stock, Op.lt, low_limit));
    }
    if (level === StockLevel.IN_STOCK) where.push(Sequelize.where(stock, Op.gte, low_limit));
    if (level === StockLevel.LOW_STOCK_VARIANTS) where.push(Sequelize.where(lowVariants, Op.gt, 0));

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
        [lowVariants, 'low_variants'], // "1 low-stock variant" badge
      ],
      include: inventoryInclude,
      distinct: true,
      ...paginationOptions(page, limit),
      // newest first; by id because created_at is not selected (the category join makes a subquery)
      order: [['id', 'DESC']],
    });

    return {
      message: 'Inventory fetched successfully',
      data: rows,
      meta: paginationMeta(page, limit, count),
    };
  }

  /** Product count per filter (same search as the list) → stats cards + tab badges. */
  async summary({ search, low_limit }: InventoryFilterDto) {
    const id = productIdFrom(search);
    const searchSql = search?.trim() ? `AND (${id ? 'p.id = :id OR ' : ''}p.name LIKE :like)` : '';

    const [row] = await this.sequelize.query<Record<string, string | number | null>>(
      `SELECT
         COUNT(*) AS total,
         SUM(t.stock <= 0) AS out_of_stock,
         SUM(t.stock > 0 AND t.stock < :lowLimit) AS low_stock,
         SUM(t.stock >= :lowLimit) AS in_stock,
         SUM(t.low_variants > 0) AS low_stock_variants
       FROM (
         SELECT ${productStockSql('p')} AS stock, ${lowVariantsSql('p', ':lowLimit')} AS low_variants
         FROM products p
         WHERE p.deleted_at IS NULL ${searchSql}
       ) t`,
      {
        type: QueryTypes.SELECT,
        replacements: { lowLimit: low_limit, id, like: `%${search?.trim() ?? ''}%` },
      },
    );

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

  // ───────────── add / remove stock ─────────────

  async adjustProduct(id: number, dto: AdjustStockDto) {
    const product = await this.sequelize.transaction(async (transaction) => {
      const row = await this.productModel.findByPk(id, {
        attributes: ['id', 'stock', 'stock_status'],
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!row) throw new NotFoundException('Product not found');
      return applyAdjust(row, dto, transaction);
    });

    return { message: stockMessage(dto), data: product };
  }

  /** Only a variant with its own stock — "Default Price" on → its stock is the product stock. */
  async adjustVariant(id: number, dto: AdjustStockDto) {
    const variant = await this.sequelize.transaction(async (transaction) => {
      const row = await this.variantModel.findByPk(id, {
        attributes: ['id', 'product_id', 'default_price', 'stock', 'stock_status'],
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!row) throw new NotFoundException('Variant not found');
      if (row.default_price || row.stock == null) {
        throw new BadRequestException('This variant uses the product stock. Adjust the product instead.');
      }
      return applyAdjust(row, dto, transaction);
    });

    return { message: stockMessage(dto), data: variant };
  }
}

// ───────────── helpers ─────────────

const THUMBNAIL_SQL =
  '(SELECT url FROM product_images WHERE product_images.product_id = `Product`.`id` ORDER BY sort_order ASC LIMIT 1)';

const inventoryInclude: Includeable[] = [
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

/** "25" / "#25" → 25, anything else → null */
function productIdFrom(search?: string) {
  const match = /^#?(\d+)$/.exec(search?.trim() ?? '');
  return match ? Number(match[1]) : null;
}

/**
 * add → stock + quantity (back in stock)
 * remove → stock - quantity (can't go under 0), reaches 0 → out of stock
 */
async function applyAdjust<T extends Product | ProductVariant>(
  row: T,
  { type, quantity }: AdjustStockDto,
  transaction: Transaction,
) {
  const current = row.stock ?? 0;
  if (type === StockAdjustType.REMOVE && quantity > current) {
    throw new BadRequestException(`Only ${current} in stock, can't remove ${quantity}`);
  }

  const stock = type === StockAdjustType.ADD ? current + quantity : current - quantity;
  const stock_status =
    stock <= 0
      ? StockStatus.OUT_OF_STOCK
      : type === StockAdjustType.ADD
        ? StockStatus.IN_STOCK
        : row.stock_status;

  return row.update({ stock, stock_status }, { transaction });
}

const stockMessage = ({ type, quantity }: AdjustStockDto) =>
  type === StockAdjustType.ADD ? `${quantity} added to stock` : `${quantity} removed from stock`;
