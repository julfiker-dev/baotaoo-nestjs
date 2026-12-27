import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op, type WhereOptions } from 'sequelize';
import { throwFieldError } from '@/common/utils/app-error';
import { paginationMeta, paginationOptions } from '@/common/utils/pagination.util';
import type { CreateGuestOrderDto } from '@/modules/orders/dto/create-order.dto';
import { OrdersService } from '@/modules/orders/orders.service';
import { Product } from '@/modules/products/models/product.model';
import { SETTINGS_ID, Setting } from '@/modules/settings/models/setting.model';
import { StorageService, UPLOADS_PREFIX } from '@/shared/storage/storage.service';
import type {
  CreateLandingPageDto,
  UpdateLandingPageDto,
} from './dto/create-landing-page.dto';
import type { QueryLandingPageDto } from './dto/query-landing-page.dto';
import {
  LANDING_UPLOAD_FOLDER,
  LandingPageStatus,
  RESERVED_SLUGS,
} from './landing-page.constants';
import { LandingPage } from './models/landing-page.model';

/** "/uploads/landing-pages/" → only photos uploaded by the builder are ever deleted */
const OWN_UPLOADS = `${UPLOADS_PREFIX}${LANDING_UPLOAD_FOLDER}/`;

/** Every builder upload URL used anywhere in the page's JSON. */
function uploadsIn(...values: unknown[]): Set<string> {
  const found = new Set<string>();
  const walk = (v: unknown) => {
    if (typeof v === 'string') {
      if (v.includes(OWN_UPLOADS)) found.add(v);
    } else if (Array.isArray(v)) {
      v.forEach(walk);
    } else if (v && typeof v === 'object') {
      Object.values(v).forEach(walk);
    }
  };
  values.forEach(walk);
  return found;
}

@Injectable()
export class LandingPagesService {
  constructor(
    @InjectModel(LandingPage) private readonly pageModel: typeof LandingPage,
    @InjectModel(Product) private readonly productModel: typeof Product,
    @InjectModel(Setting) private readonly settingModel: typeof Setting,
    private readonly storageService: StorageService,
    private readonly ordersService: OrdersService,
  ) {}

  // ───────────── admin ─────────────

  async create(dto: CreateLandingPageDto, userId: number | null) {
    await this.checkSlug(dto.slug);
    await this.checkProduct(dto.product_id);

    const page = await this.pageModel.create({
      ...dto,
      product_id: dto.product_id ?? null,
      status: dto.status ?? LandingPageStatus.UNPUBLISHED,
      template: dto.template ?? 'blank',
      published_at: dto.status === LandingPageStatus.PUBLISHED ? new Date() : null,
      created_by: userId,
    });
    return { message: 'Landing page created successfully', data: page };
  }

  async findAllAdmin(query: QueryLandingPageDto) {
    const { page, limit, search, status } = query;

    const where: WhereOptions = {};
    if (status) Object.assign(where, { status });
    if (search?.trim()) {
      const like = `%${search.trim()}%`;
      Object.assign(where, { [Op.or]: [{ title: { [Op.like]: like } }, { slug: { [Op.like]: like } }] });
    }

    const [{ rows, count }, stats] = await Promise.all([
      this.pageModel.findAndCountAll({
        where,
        ...paginationOptions(page, limit),
        order: [['updated_at', 'DESC']],
      }),
      this.stats(),
    ]);

    return {
      message: 'Landing pages fetched successfully',
      data: rows,
      meta: { ...paginationMeta(page, limit, count), stats },
    };
  }

  async findOneAdmin(id: number) {
    return { message: 'Landing page fetched successfully', data: await this.getOrFail(id) };
  }

  async update(id: number, dto: UpdateLandingPageDto) {
    const page = await this.getOrFail(id);
    if (dto.slug && dto.slug !== page.slug) await this.checkSlug(dto.slug, id);
    if (dto.product_id !== undefined) await this.checkProduct(dto.product_id);

    const before = uploadsIn(page.theme, page.product_data, page.blocks);
    const becomesPublished =
      dto.status === LandingPageStatus.PUBLISHED && page.status !== LandingPageStatus.PUBLISHED;

    await page.update({
      ...dto,
      ...(becomesPublished && { published_at: new Date() }),
    });

    // photos taken out of the page are deleted (unless another page still uses them)
    const after = uploadsIn(page.theme, page.product_data, page.blocks);
    await this.removeUnused([...before].filter((url) => !after.has(url)), id);

    return { message: 'Landing page updated successfully', data: page };
  }

  async updateStatus(id: number, status: LandingPageStatus) {
    const page = await this.getOrFail(id);
    await page.update({
      status,
      ...(status === LandingPageStatus.PUBLISHED && !page.published_at && { published_at: new Date() }),
    });
    const message = status === LandingPageStatus.PUBLISHED ? 'Landing page published' : 'Landing page unpublished';
    return { message, data: page };
  }

  async remove(id: number) {
    const page = await this.getOrFail(id);
    const photos = uploadsIn(page.theme, page.product_data, page.blocks);
    await page.destroy();
    await this.removeUnused([...photos], id);
    return { message: 'Landing page deleted successfully', data: null };
  }

  /** One photo from the builder → its public URL (the page JSON stores only the URL). */
  async uploadImage(image?: any) {
    if (!image) throwFieldError('Image is required', [{ field: 'image', message: 'Image is required' }]);
    const { url } = await this.storageService.upload(LANDING_UPLOAD_FOLDER, image);
    return { message: 'Image uploaded successfully', data: { url } };
  }

  // ───────────── storefront ─────────────

  /** Every published page's link and last change (for the storefront sitemap). */
  async findPublicLinks() {
    const rows = await this.pageModel.findAll({
      where: { status: LandingPageStatus.PUBLISHED },
      attributes: ['slug', 'updated_at'],
      order: [['updated_at', 'DESC']],
    });
    return { message: 'Landing page links fetched successfully', data: rows };
  }

  /** A published page by slug, with the delivery charges the order form shows. */
  async findPublic(slug: string) {
    const page = await this.pageModel.findOne({
      where: { slug, status: LandingPageStatus.PUBLISHED },
      attributes: ['id', 'title', 'slug', 'template', 'product_id', 'theme', 'product_data', 'blocks', 'updated_at'],
    });
    if (!page) throw new NotFoundException('Landing page not found');

    const settings = await this.settingModel.findByPk(SETTINGS_ID, {
      attributes: ['inside_dhaka', 'outside_dhaka'],
    });
    const json = page.toJSON();
    return {
      message: 'Landing page fetched successfully',
      data: {
        ...json,
        // hidden sections never leave the server
        blocks: json.blocks.filter((b: Record<string, unknown>) => !b.hidden),
        delivery: {
          inside_dhaka: Number(settings?.inside_dhaka ?? 0),
          outside_dhaka: Number(settings?.outside_dhaka ?? 0),
        },
      },
    };
  }

  /**
   * Order from a page's order form: the guest order flow (same validation, stock and
   * prices as POST /orders/guest), limited to the page's product, counted on the page.
   */
  async placeOrder(slug: string, dto: CreateGuestOrderDto) {
    const page = await this.pageModel.findOne({
      where: { slug, status: LandingPageStatus.PUBLISHED },
      attributes: ['id', 'product_id'],
    });
    if (!page) throw new NotFoundException('Landing page not found');
    if (!page.product_id) throw new BadRequestException('This page has no product to order yet');
    if (dto.items.some((item) => item.product_id !== page.product_id)) {
      throwFieldError('This page only sells its own product', [
        { field: 'items', message: 'Only the product of this page can be ordered here' },
      ]);
    }

    const result = await this.ordersService.createGuest(dto);
    await this.pageModel.increment('orders_count', { where: { id: page.id } });
    return result;
  }

  // ───────────── helpers ─────────────

  private async getOrFail(id: number) {
    const page = await this.pageModel.findByPk(id);
    if (!page) throw new NotFoundException('Landing page not found');
    return page;
  }

  private async stats() {
    const [total, published, orders] = await Promise.all([
      this.pageModel.count(),
      this.pageModel.count({ where: { status: LandingPageStatus.PUBLISHED } }),
      this.pageModel.sum('orders_count'),
    ]);
    return { total, published, orders: Number(orders) || 0 };
  }

  private async checkSlug(slug: string, exceptId?: number) {
    if (RESERVED_SLUGS.has(slug)) {
      throwFieldError('This page link is reserved', [
        { field: 'slug', message: `"${slug}" is used by the website. Pick another page link.` },
      ]);
    }
    const taken = await this.pageModel.findOne({
      where: { slug, ...(exceptId && { id: { [Op.ne]: exceptId } }) },
      attributes: ['id'],
    });
    if (taken) {
      throwFieldError('This page link is already used', [
        { field: 'slug', message: `/${slug} is already used by another landing page` },
      ]);
    }
  }

  private async checkProduct(productId?: number | null) {
    if (!productId) return;
    const exists = await this.productModel.count({ where: { id: productId } });
    if (!exists) {
      throwFieldError('Product not found', [{ field: 'product_id', message: 'Pick an existing product' }]);
    }
  }

  /** Deletes builder photos that no other landing page uses (copies share photos). */
  private async removeUnused(urls: string[], exceptId: number) {
    if (!urls.length) return;
    const others = await this.pageModel.findAll({
      where: { id: { [Op.ne]: exceptId } },
      attributes: ['theme', 'product_data', 'blocks'],
    });
    const used = uploadsIn(others.map((p) => [p.theme, p.product_data, p.blocks]));
    await Promise.all(urls.filter((url) => !used.has(url)).map((url) => this.storageService.remove(url)));
  }
}
