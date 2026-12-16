import {
  Inject,
  Injectable,
  Logger,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import { MailerService } from '@nestjs-modules/mailer';
import { Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { mailConfig } from '@/config/configuration';
import type { PaginationQueryDto } from '@/common/dto/pagination-query.dto';
import {
  paginationMeta,
  paginationOptions,
} from '@/common/utils/pagination.util';
import { discountPrice } from '@/common/utils/slug.util';
import { Category } from '@/modules/categories/models/category.model';
import { Newsletter } from '@/modules/newsletter/models/newsletter.model';
import {
  SETTINGS_ID as SITE_SETTINGS_ID,
  Setting,
} from '@/modules/settings/models/setting.model';
import { Product } from '@/modules/products/models/product.model';
import { ProductImage } from '@/modules/products/models/product-image.model';
import type { AddFlashSaleProductDto } from './dto/add-flash-sale-product.dto';
import type { UpdateFlashSaleDto } from './dto/update-flash-sale.dto';
import { FlashSaleProduct } from './models/flash-sale-product.model';
import { FlashSale } from './models/flash-sale.model';

const SETTINGS_ID = 1;

const thumbnail = (table: string) =>
  Sequelize.literal(
    `(SELECT url FROM product_images WHERE product_images.product_id = ${table}.id ORDER BY sort_order ASC LIMIT 1)`,
  );

/** Subscribers mailed at a time (the next batch starts when this one is done). */
const MAIL_BATCH = 50;

@Injectable()
export class FlashSaleService {
  private readonly logger = new Logger(FlashSaleService.name);

  constructor(
    @InjectModel(FlashSale) private readonly flashSaleModel: typeof FlashSale,
    @InjectModel(FlashSaleProduct)
    private readonly flashProductModel: typeof FlashSaleProduct,
    @InjectModel(Product) private readonly productModel: typeof Product,
    @InjectModel(Newsletter)
    private readonly newsletterModel: typeof Newsletter,
    @InjectModel(Setting) private readonly settingModel: typeof Setting,
    private readonly mailerService: MailerService,
    @Inject(mailConfig.KEY)
    private readonly mail: ConfigType<typeof mailConfig>,
  ) {}

  // ───────────── flash price (used by products, cart, wishlist, orders) ─────────────

  /** Sale running now → { end_at, offers: product_id → offer % }, otherwise null. */
  async running(productIds: number[]): Promise<RunningSale | null> {
    if (!productIds.length) return null;

    const settings = await this.flashSaleModel.findByPk(SETTINGS_ID);
    if (!settings || !isRunning(settings)) return null;

    const rows = await this.flashProductModel.findAll({
      where: { product_id: [...new Set(productIds.map(Number))] },
      attributes: ['product_id', 'offer'],
      raw: true,
    });
    if (!rows.length) return null;

    return {
      end_at: settings.end_at,
      offers: new Map(rows.map((r) => [Number(r.product_id), Number(r.offer)])),
    };
  }

  /**
   * Plain product objects → flash offer put on the ones in the running sale.
   * The product's own price / offer in the database is never changed.
   * Also covers variant prices and `related_products`.
   */
  async apply<T extends Record<string, any>>(products: T[]): Promise<T[]> {
    const ids = products.flatMap((p) => [
      p.id,
      ...(p.related_products ?? []).map((r: any) => r.id),
    ]);
    const sale = await this.running(ids);
    products.forEach((p) => withFlash(p, sale));
    return products;
  }

  // ───────────── storefront ─────────────

  async findPublic() {
    const settings = await this.flashSaleModel.findByPk(SETTINGS_ID);
    if (!settings || !isRunning(settings)) {
      return { message: 'No flash sale running', data: [] };
    }

    const items = await this.flashProductModel.findAll({
      attributes: ['product_id'],
      include: [
        {
          model: Product,
          as: 'product',
          required: true,
          where: { is_active: true },
          attributes: [
            'id',
            'name',
            'slug',
            'selling_price',
            'offer',
            'offer_price',
            'stock',
            'stock_status',
          ],
          include: [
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
          ],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    const products = await this.apply(
      items.map(({ product }) => ({ ...product!.toJSON(), wish_list: false })),
    );

    return {
      message: 'Flash sale products fetched successfully',
      data: products,
    };
  }

  async findAdmin({ page, limit }: PaginationQueryDto) {
    const { rows, count } = await this.flashProductModel.findAndCountAll({
      attributes: ['id', 'product_id', 'offer', 'offer_price', 'created_at'],
      include: [
        {
          model: Product,
          as: 'product',
          required: true,
          attributes: [
            'id',
            'name',
            'selling_price',
            [thumbnail('product'), 'thumbnail'],
          ],
        },
      ],
      ...paginationOptions(page, limit),
    });

    return {
      message: 'Flash sale products fetched successfully',
      data: rows,
      meta: paginationMeta(page, limit, count),
    };
  }

  async findSettings() {
    const settings = await this.flashSaleModel.findByPk(SETTINGS_ID);
    return {
      message: 'Flash sale settings fetched successfully',
      data: settings,
    };
  }

  async saveSettings(dto: UpdateFlashSaleDto) {
    const start_at = new Date(dto.start_at);
    const end_at = new Date(dto.end_at);
    if (end_at <= start_at) {
      const message = 'End time must be after start time';
      throw new UnprocessableEntityException({
        message,
        errors: [{ field: 'end_at', message }],
      });
    }

    const fields = { start_at, end_at, is_active: dto.is_active };
    const existing = await this.flashSaleModel.findByPk(SETTINGS_ID);

    if (existing) {
      await existing.update(fields);
      return { message: 'Flash sale updated successfully', data: existing };
    }

    const settings = await this.flashSaleModel.create({
      id: SETTINGS_ID,
      ...fields,
    });
    return { message: 'Flash sale created successfully', data: settings };
  }

  async addProduct({ product_id, offer }: AddFlashSaleProductDto) {
    const product = await this.productModel.findByPk(product_id, {
      attributes: ['id', 'selling_price'],
    });
    if (!product) throw new NotFoundException('Product not found');

    const isNew = !(await this.flashProductModel.count({
      where: { product_id },
    }));
    const [item] = await this.flashProductModel.upsert({
      product_id,
      offer,
      offer_price: discountPrice(product.selling_price, offer),
    });

    // newly added → mail every subscriber in the background, after the response is sent
    // (only changing the offer of a product already in the sale sends nothing)
    if (isNew) {
      setImmediate(() => {
        this.mailSubscribers(product_id, offer).catch((error) =>
          this.logger.error(
            `Flash sale mail failed (product #${product_id})`,
            error as Error,
          ),
        );
      });
    }

    return { message: 'Product added to flash sale', data: item };
  }

  async removeProduct(productId: number) {
    const deleted = await this.flashProductModel.destroy({
      where: { product_id: productId },
    });
    if (!deleted)
      throw new NotFoundException('Product is not in the flash sale');
    return { message: 'Product removed from flash sale', data: null };
  }

  /**
   * "discount" mail → every active newsletter subscriber, MAIL_BATCH at a time until all are done.
   * Only when the flash sale is on and not over (running now or starting later).
   * A failed address is logged and skipped; the rest keep going.
   */
  private async mailSubscribers(productId: number, offer: number) {
    const sale = await this.flashSaleModel.findByPk(SETTINGS_ID);
    if (!sale?.is_active || sale.end_at.getTime() <= Date.now()) return;

    const product = await this.productModel.findByPk(productId, {
      attributes: [
        'id',
        'name',
        'slug',
        'selling_price',
        [thumbnail('Product'), 'thumbnail'],
      ],
    });
    if (!product) return;

    const settings = await this.settingModel.findByPk(SITE_SETTINGS_ID, {
      attributes: ['company_email'],
    });
    const context = {
      product_name: product.name,
      product_image: (product.get('thumbnail') as string | null) ?? null,
      product_url: `${this.mail.url}/products/${product.slug}`,
      offer: Number(offer),
      selling_price: taka(product.selling_price),
      offer_price: taka(discountPrice(product.selling_price, offer)),
      starts_at:
        sale.start_at.getTime() > Date.now() ? dhakaTime(sale.start_at) : null,
      ends_at: dhakaTime(sale.end_at),
      company_email: settings?.company_email ?? null,
      frontendurl: this.mail.url,
      year: new Date().getFullYear(),
    };
    const subject = `Flash Sale: ${context.offer}% off ${product.name}`;

    let lastId = 0;
    let sent = 0;
    let failed = 0;
    for (;;) {
      const batch = await this.newsletterModel.findAll({
        where: { is_active: true, id: { [Op.gt]: lastId } },
        attributes: ['id', 'email'],
        order: [['id', 'ASC']],
        limit: MAIL_BATCH,
        raw: true,
      });
      if (!batch.length) break;
      lastId = batch[batch.length - 1].id;

      const results = await Promise.allSettled(
        batch.map(({ email }) =>
          this.mailerService.sendMail({
            to: email,
            subject,
            template: 'discount',
            context,
          }),
        ),
      );
      results.forEach((result, i) => {
        if (result.status === 'fulfilled') sent += 1;
        else {
          failed += 1;
          this.logger.warn(
            `Flash sale mail to ${batch[i].email} failed: ${String(result.reason)}`,
          );
        }
      });
    }

    this.logger.log(
      `Flash sale mail (product #${productId}): ${sent} sent, ${failed} failed`,
    );
  }
}

// ───────────── helpers ─────────────

export type RunningSale = { end_at: Date; offers: Map<number, number> };

/** On, and now is between start and end. */
function isRunning(settings: FlashSale) {
  const now = Date.now();
  return (
    settings.is_active &&
    settings.start_at.getTime() <= now &&
    now < settings.end_at.getTime()
  );
}

/**
 * In the sale → offer / offer_price = flash (replaces the product's own offer, not added to it)
 * and `flash_sale: { offer, end_at }`. Not in the sale → `flash_sale: null`, prices untouched.
 */
function withFlash(product: Record<string, any>, sale: RunningSale | null) {
  const offer = sale?.offers.get(Number(product.id));

  if (offer) {
    setOffer(product, offer);
    for (const variation of product.variations ?? []) {
      for (const value of variation.values ?? []) {
        if (value.variants?.selling_price != null)
          setOffer(value.variants, offer);
      }
    }
    product.flash_sale = { offer, end_at: sale!.end_at };
  } else {
    product.flash_sale = null;
  }

  (product.related_products ?? []).forEach((r: any) => withFlash(r, sale));
}

/** Flash price always from the selling price: 1000 − 20% = 800. */
function setOffer(target: Record<string, any>, offer: number) {
  target.offer = offer;
  target.offer_price = Number(discountPrice(target.selling_price, offer));
}

/** 1200 → "৳1,200" */
const taka = (value: unknown) =>
  `৳${Number(value ?? 0).toLocaleString('en-US')}`;

/** Date → "28 Nov 2026, 10:00 PM" (Bangladesh time) */
const dhakaTime = (date: Date) =>
  date.toLocaleString('en-GB', {
    timeZone: 'Asia/Dhaka',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
