import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op, type Includeable } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { discountPrice } from '@/common/utils/slug.util';
import { Category } from '@/modules/categories/models/category.model';
import type { RunningSale } from '@/modules/flash-sale/flash-sale.service';
import { FlashSaleService } from '@/modules/flash-sale/flash-sale.service';
import { ProductVariant } from '@/modules/products/models/product-variant.model';
import { ProductVariationValue } from '@/modules/products/models/product-variation-value.model';
import { ProductVariation } from '@/modules/products/models/product-variation.model';
import { Product } from '@/modules/products/models/product.model';
import { StockStatus } from '@/modules/products/product.constants';
import type { CartItemDto, GuestCartDto, UpdateCartQuantityDto } from './dto/cart-item.dto';
import { Cart } from './models/cart.model';

/**
 * Logged-in user → cart rows in the database.
 * Guest           → { product_id, value_ids, quantity } saved in the browser, lines from `POST /cart/guest`.
 * Both return the same line shape (see `toLine`): price / image / options come from the chosen variation.
 */
@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart) private readonly cartModel: typeof Cart,
    @InjectModel(Product) private readonly productModel: typeof Product,
    @InjectModel(ProductVariant) private readonly variantModel: typeof ProductVariant,
    private readonly flashSaleService: FlashSaleService,
  ) {}

  async findAll(userId: number) {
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
    const data = rows.map((row) =>
      toLine(row.product!, toIds(row.value_ids), row.quantity, sale, row.id),
    );
    return { message: 'Cart fetched successfully', data };
  }

  async findGuest({ items }: GuestCartDto) {
    for (const { product_id, value_ids = [], quantity } of items) {
      await this.assertStock(product_id, value_ids, quantity, true);
    }

    const products = await this.productModel.findAll({
      where: { id: items.map((i) => i.product_id), is_active: true },
      attributes: productAttributes('Product'),
      include: productInclude,
    });

    // same order as the browser, same shape as the logged-in cart
    const sale = await this.flashSaleService.running(products.map((p) => p.id));
    const data = items.flatMap(({ product_id, value_ids = [], quantity }) => {
      const product = products.find((p) => p.id === product_id);
      return product ? [toLine(product, value_ids, quantity, sale)] : [];
    });

    return { message: 'Cart fetched successfully', data };
  }

  /** Adds the line, or increases its quantity when the same product + variation is already in the cart. */
  async add(userId: number, { product_id, value_ids = [], quantity }: CartItemDto) {
    const product = await this.productModel.findByPk(product_id, {
      attributes: ['id'],
      include: productInclude.slice(1), // variations only
    });
    if (!product) throw new NotFoundException('Product not found');

    const validIds = (product.variations ?? []).flatMap((v) => (v.values ?? []).map((x) => x.id));
    if (value_ids.some((id) => !validIds.includes(id))) {
      throw new BadRequestException('Invalid variation for this product');
    }
    // required variation (e.g. Size) with no value chosen → "Please select Size"
    const missing = (product.variations ?? []).find(
      (v) => v.is_required && !(v.values ?? []).some((x) => value_ids.includes(x.id)),
    );
    if (missing) throw new BadRequestException(`Please select ${missing.name}`);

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

  async updateQuantity(userId: number, id: number, { quantity }: UpdateCartQuantityDto) {
    const item = await this.cartModel.findOne({ where: { id, user_id: userId } });
    if (!item) throw new NotFoundException('Item is not in the cart');

    await this.assertStock(item.product_id, toIds(item.value_ids), quantity);
    await item.update({ quantity });
    return { message: 'Cart updated', data: item };
  }

  async remove(userId: number, id: number) {
    const deleted = await this.cartModel.destroy({ where: { id, user_id: userId } });
    if (!deleted) throw new NotFoundException('Item is not in the cart');
    return { message: 'Removed from cart', data: null };
  }

  async clear(userId: number) {
    await this.cartModel.destroy({ where: { user_id: userId } });
    return { message: 'Cart cleared', data: null };
  }

  /**
   * Out of stock / not enough stock → 400. Checks the product, and the chosen variation values
   * that have their own stock (product_variants). The final check + stock reduce is in the order transaction.
   */
  private async assertStock(productId: number, valueIds: number[], quantity: number, skipMissing = false) {
    const product = await this.productModel.findByPk(productId, {
      attributes: ['id', 'name', 'stock', 'stock_status'],
    });
    if (!product) {
      if (skipMissing) return; // guest cart: deleted product is just left out of the lines
      throw new NotFoundException('Product not found');
    }
    checkStock(product.name, product, quantity);

    if (!valueIds.length) return;
    const variants = await this.variantModel.findAll({
      // stock null = "Default Price" on → only the main product stock counts
      where: { product_id: productId, variation_value_id: valueIds, stock: { [Op.ne]: null } },
      attributes: ['stock', 'stock_status'],
    });
    for (const variant of variants) checkStock(`${product.name} (selected option)`, variant, quantity);
  }
}

function checkStock(
  name: string,
  row: { stock: number | null; stock_status: StockStatus | null },
  quantity: number,
) {
  const stock = row.stock ?? 0;
  if (row.stock_status === StockStatus.OUT_OF_STOCK || stock <= 0) {
    throw new BadRequestException(`${name} is out of stock`);
  }
  if (stock < quantity) throw new BadRequestException(`Only ${stock} left of ${name}`);
}

// ───────────── helpers ─────────────

/** [7, 4, 4] → "4,7" (one key for the same choice in any order) */
const toKey = (ids: number[]) => [...new Set(ids)].sort((a, b) => a - b).join(',');
const toIds = (key: string) => (key ? key.split(',').map(Number) : []);

/**
 * One cart line, ready to show:
 * - options: chosen variation labels, e.g. [{ name: 'color', label: 'M' }]
 * - price / image: from the last chosen value that has its own (same rule as the product page)
 * - flash sale running + product in it → offer / offer_price = flash offer on that price, `flash_offer` set
 */
function toLine(
  product: Product,
  valueIds: number[],
  quantity: number,
  sale: RunningSale | null,
  id?: number,
) {
  const { variations = [], ...info } = product.toJSON() as any;

  const chosen = variations.flatMap((variation: any) => {
    const value = variation.values.find((x: any) => valueIds.includes(x.id));
    return value ? [{ variation, value }] : [];
  });

  const priced = chosen.findLast((c: any) => c.value.variants?.selling_price != null)?.value.variants ?? info;
  const image =
    chosen.map((c: any) => c.value.variants?.image ?? c.value.image).findLast(Boolean) ?? info.thumbnail;
  const flashOffer = sale?.offers.get(Number(info.id)) ?? null;

  return {
    id: id ?? null,
    key: `${info.id}:${toKey(valueIds)}`,
    product_id: info.id,
    value_ids: valueIds,
    quantity,
    options: chosen.map((c: any) => ({ name: c.variation.name, label: c.value.label })),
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

const productAttributes = (table: string) => [
  'id',
  'name',
  'slug',
  'selling_price',
  'offer_price',
  'offer',
  'stock',
  'stock_status',
  [
    Sequelize.literal(
      `(SELECT url FROM product_images WHERE product_images.product_id = ${table}.id ORDER BY sort_order ASC LIMIT 1)`,
    ),
    'thumbnail',
  ] as [ReturnType<typeof Sequelize.literal>, string],
];

const productInclude: Includeable[] = [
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
