import { randomInt } from 'node:crypto';
import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import { MailerService } from '@nestjs-modules/mailer';
import bcrypt from 'bcryptjs';
import { Op, type Includeable, type Transaction, type WhereOptions } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Role } from '@/common/constants/role.enum';
import type { AuthUser } from '@/common/interfaces/jwt-payload.interface';
import { throwFieldError } from '@/common/utils/app-error';
import { paginationMeta, paginationOptions } from '@/common/utils/pagination.util';
import { mailConfig } from '@/config/configuration';
import { CartService } from '@/modules/cart/cart.service';
import { StockStatus } from '@/modules/products/product.constants';
import { ProductVariant } from '@/modules/products/models/product-variant.model';
import { Product } from '@/modules/products/models/product.model';
import { SETTINGS_ID, Setting } from '@/modules/settings/models/setting.model';
import { User } from '@/modules/users/models/user.model';
import type { CreateGuestOrderDto, CreateOrderDto } from './dto/create-order.dto';
import type { QueryOrderDto, UpdateOrderStatusDto } from './dto/query-order.dto';
import { OrderBilling } from './models/order-billing.model';
import { OrderItem } from './models/order-item.model';
import { OrderPayment } from './models/order-payment.model';
import { OrderStatusHistory } from './models/order-status-history.model';
import { Order } from './models/order.model';
import {
  ORDER_NO_OFFSET,
  OrderStatus,
  OrderType,
  PaymentMethod,
  PaymentStatus,
  toOrderNo,
} from './order.constants';

type CartLine = Awaited<ReturnType<CartService['findAll']>>['data'][number];
type GuestAccount = { name: string; email: string; password: string };
/** One ordered line, as far as stock cares: product + chosen variation values + quantity. */
type StockLine = { product_id: number | null; value_ids: number[]; quantity: number };

const SALT_ROUNDS = 10;

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @InjectModel(Order) private readonly orderModel: typeof Order,
    @InjectModel(OrderItem) private readonly itemModel: typeof OrderItem,
    @InjectModel(OrderBilling) private readonly billingModel: typeof OrderBilling,
    @InjectModel(OrderPayment) private readonly paymentModel: typeof OrderPayment,
    @InjectModel(OrderStatusHistory) private readonly historyModel: typeof OrderStatusHistory,
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(Setting) private readonly settingModel: typeof Setting,
    @InjectModel(Product) private readonly productModel: typeof Product,
    @InjectModel(ProductVariant) private readonly variantModel: typeof ProductVariant,
    private readonly cartService: CartService,
    private readonly mailerService: MailerService,
    private readonly sequelize: Sequelize,
    @Inject(mailConfig.KEY) private readonly mail: ConfigType<typeof mailConfig>,
  ) { }

  // ───────────── place an order ─────────────


  async create(userId: number, dto: CreateOrderDto) {
    const { data: lines } = await this.cartService.findAll(userId);
    const order = await this.place(lines, dto, userId);
    await this.cartService.clear(userId);
    return { message: 'Order placed successfully', data: order };
  }

  /** Guest → items come from the request (the browser cart, cleared by the frontend). */
  async createGuest({ items, ...dto }: CreateGuestOrderDto) {
    const email = dto.email.trim().toLowerCase();
    const existing = await this.userModel.findOne({
      where: { email },
      attributes: ['id'],
      paranoid: false,
    });
    if (existing) {
      const message = 'Email already exists. Please use a different email.';
      throwFieldError(message, [{ field: 'email', message }]);
    }

    const { data: lines } = await this.cartService.findGuest({ items });
    const order = await this.place(lines, dto, null);
    return { message: 'Order placed successfully', data: order };
  }

  /** orders + order_billings + order_payments + order_items + first "pending" history, all or nothing. */
  private async place(lines: CartLine[], dto: CreateOrderDto, userId: number | null) {
    if (!lines.length) throw new BadRequestException('Cart is empty');

    const subtotal = lines.reduce((sum, l) => sum + unitPrice(l) * l.quantity, 0);
    // Dhaka division → inside Dhaka, every other division → outside Dhaka (from settings)
    const settings = await this.settingModel.findByPk(SETTINGS_ID);
    if (!settings) throw new BadRequestException('Delivery charge is not set');
    const delivery_charge = Number(
      dto.division.trim().toLowerCase() === 'dhaka'
        ? settings.inside_dhaka
        : settings.outside_dhaka,
    );
    const total = subtotal + delivery_charge;

    const orderId = await this.sequelize.transaction(async (transaction) => {
      // checks + reduces product / variant stock (rows locked → two buyers can't take the same stock)
      await this.takeStock(lines, transaction);

      const order = await this.orderModel.create(
        {
          user_id: userId,
          type: userId ? OrderType.CUSTOMER : OrderType.GUEST,
          subtotal,
          delivery_charge,
          total,
          status: OrderStatus.PENDING,
        },
        { transaction },
      );

      await this.billingModel.create(
        {
          order_id: order.id,
          name: dto.name.trim(),
          phone: dto.phone,
          email: dto.email.trim().toLowerCase(),
          address: dto.address.trim(),
          division: dto.division.trim(),
          district: dto.district.trim(),
          thana: dto.thana.trim(),
          note: dto.note?.trim() || null,
        },
        { transaction },
      );

      await this.paymentModel.create(
        {
          order_id: order.id,
          method: dto.payment_method ?? PaymentMethod.COD,
          amount: total,
          status: PaymentStatus.UNPAID,
        },
        { transaction },
      );

      await this.itemModel.bulkCreate(
        lines.map((l) => ({
          order_id: order.id,
          product_id: l.product_id,
          value_ids: l.value_ids.join(','),
          quantity: l.quantity,
          name: l.product.name,
          slug: l.product.slug ?? null,
          image: l.image ?? null,
          options: l.options
            .map((o: { name: string; label: string }) => `${o.name}: ${o.label}`)
            .join(' · '),
          price: unitPrice(l),
          flash_offer: l.flash_offer ?? null,
        })),
        { transaction },
      );

      await this.historyModel.create(
        { order_id: order.id, status: OrderStatus.PENDING },
        { transaction },
      );

      return order.id;
    });

    return this.findWithRelations(orderId);
  }

  // ───────────── list & details (admin → all, customer/guest → own) ─────────────

  async findAll(user: AuthUser, { page, limit, search, status, type }: QueryOrderDto) {
    const admin = isAdminRole(user.role);
    const where: WhereOptions[] = [];
    if (!admin) where.push({ user_id: Number(user.sub) });
    if (status) where.push({ status });
    if (admin && type) where.push({ type });

    if (search) {
      const id = orderIdFromNo(search);
      if (admin) {
        const like = { [Op.like]: `%${search.trim()}%` };
        where.push({
          [Op.or]: [
            ...(id ? [{ id }] : []),
            { '$billing.name$': like },
            { '$billing.phone$': like },
            { '$billing.email$': like },
          ],
        });
      } else {
        where.push({ id: id ?? -1 });
      }
    }

    const include: Includeable[] = [
      admin
        ? {
          model: OrderBilling,
          as: 'billing',
          attributes: ['name', 'phone', 'email', 'division'],
        }
        : {
          model: OrderItem,
          as: 'items',
          attributes: ['id', 'name', 'slug', 'image', 'quantity', 'price', 'options', 'flash_offer'],
          separate: true,
          order: [['id', 'ASC']],
        },
      {
        // latest payment only (an order can have retries)
        model: OrderPayment,
        as: 'payments',
        attributes: ['id', 'method', 'status', 'amount'],
        separate: true,
        order: [['id', 'DESC']],
      },
    ];

    const { rows, count } = await this.orderModel.findAndCountAll({
      where: { [Op.and]: where },
      attributes: {
        include: [
          [
            Sequelize.literal(
              '(SELECT COUNT(*) FROM order_items WHERE order_items.order_id = `Order`.`id`)',
            ),
            'items_count',
          ],
        ],
      },
      include,
      distinct: true,
      ...paginationOptions(page, limit),
    });

    return {
      message: 'Orders fetched successfully',
      data: rows,
      meta: paginationMeta(page, limit, count),
    };
  }

  async findOne(user: AuthUser, id: number) {
    const admin = isAdminRole(user.role);
    const userId = admin ? undefined : Number(user.sub);
    return {
      message: 'Order fetched successfully',
      data: await this.findWithRelations(id, { userId, includeHistory: admin }),
    };
  }

  // ───────────── admin actions ─────────────


  async updateStatus(id: number, adminId: number, { status, cancel_reason }: UpdateOrderStatusDto) {
    const note = cancel_reason?.trim() || null;
    if (status === OrderStatus.CANCELLED && !note) {
      throw new BadRequestException('Cancel reason is required');
    }

    let account: GuestAccount | null = null;

    await this.sequelize.transaction(async (transaction) => {
      const order = await this.orderModel.findByPk(id, {
        include: [{ model: OrderBilling, as: 'billing' }],
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!order) throw new NotFoundException('Order not found');
      if (order.status === status) {
        throw new BadRequestException(`Order is already ${status}`);
      }

      if (status === OrderStatus.ACCEPTED && order.type === OrderType.GUEST && !order.user_id) {
        const result = await this.linkGuestUser(order.billing as OrderBilling, transaction);
        await order.update({ user_id: result.userId }, { transaction });
        account = result.account;
      }

      // cancelled → stock goes back; cancelled order opened again → stock is taken again
      if (status === OrderStatus.CANCELLED || order.status === OrderStatus.CANCELLED) {
        const items = await this.itemModel.findAll({
          where: { order_id: order.id },
          attributes: ['product_id', 'value_ids', 'quantity'],
          transaction,
        });
        const lines = items.map((i) => ({
          product_id: i.product_id,
          value_ids: i.value_ids ? i.value_ids.split(',').map(Number) : [],
          quantity: i.quantity,
        }));
        if (status === OrderStatus.CANCELLED) await this.returnStock(lines, transaction);
        else await this.takeStock(lines, transaction);
      }

      await order.update({ status }, { transaction });
      await this.historyModel.create(
        {
          order_id: order.id,
          status,
          note: status === OrderStatus.CANCELLED ? note : null,
          changed_by: adminId,
        },
        { transaction },
      );
    });

    // response first, the mail goes out in the background
    const guest = account;
    if (guest) setImmediate(() => void this.sendGuestAccountMail(guest, id));
    // accepted → invoice goes to the customer's billing email
    if (status === OrderStatus.ACCEPTED) setImmediate(() => void this.sendInvoiceMail(id));

    return {
      message: 'Order status updated',
      data: await this.findWithRelations(id, { includeHistory: true }),
    };
  }

  async remove(id: number) {
    const deleted = await this.orderModel.destroy({ where: { id } });
    if (!deleted) throw new NotFoundException('Order not found');
    return { message: 'Order deleted successfully', data: null };
  }

  // ───────────── stock ─────────────

  /**
   * Locks the product + variant rows (SELECT … FOR UPDATE), checks every line has enough stock,
   * then reduces it. Not enough / out of stock → 400 and the whole order is rolled back.
   * Variant = a chosen variation value that has its own stock row (product_variants).
   */
  private async takeStock(lines: StockLine[], transaction: Transaction) {
    const { products, variants, productQty, variantQty } = await this.lockStock(lines, transaction);

    for (const [id, qty] of productQty) {
      const product = products.find((p) => p.id === id);
      if (!product) throw new BadRequestException('A product in the cart is no longer available');
      assertStock(product.name, product, qty);
    }
    for (const [valueId, qty] of variantQty) {
      const variant = variants.find((v) => v.variation_value_id === valueId);
      if (!variant) continue; // value without its own stock → only the product stock counts
      const name = products.find((p) => p.id === variant.product_id)?.name ?? 'Product';
      assertStock(name, variant, qty, true);
    }

    for (const product of products) await reduce(product, productQty.get(product.id)!, transaction);
    for (const variant of variants) {
      await reduce(variant, variantQty.get(variant.variation_value_id)!, transaction);
    }
  }

  /** Cancelled order → the same quantities go back to the product + variant stock. */
  private async returnStock(lines: StockLine[], transaction: Transaction) {
    const { products, variants, productQty, variantQty } = await this.lockStock(lines, transaction);
    for (const product of products) await restore(product, productQty.get(product.id)!, transaction);
    for (const variant of variants) {
      await restore(variant, variantQty.get(variant.variation_value_id)!, transaction);
    }
  }

  /** Quantity per product / per variation value (same product can be in more lines), rows locked. */
  private async lockStock(lines: StockLine[], transaction: Transaction) {
    const productQty = new Map<number, number>();
    const variantQty = new Map<number, number>();
    for (const { product_id, value_ids, quantity } of lines) {
      if (!product_id) continue; // product deleted after the order
      productQty.set(product_id, (productQty.get(product_id) ?? 0) + quantity);
      for (const valueId of value_ids) variantQty.set(valueId, (variantQty.get(valueId) ?? 0) + quantity);
    }

    const productIds = [...productQty.keys()];
    const products = productIds.length
      ? await this.productModel.findAll({
        where: { id: productIds },
        attributes: ['id', 'name', 'stock', 'stock_status'],
        order: [['id', 'ASC']], // same lock order everywhere → no deadlock
        transaction,
        lock: transaction.LOCK.UPDATE,
      })
      : [];
    const variants = variantQty.size
      ? await this.variantModel.findAll({
        // stock null = "Default Price" on → only the main product stock counts
        where: {
          product_id: productIds,
          variation_value_id: [...variantQty.keys()],
          stock: { [Op.ne]: null },
        },
        attributes: ['id', 'product_id', 'variation_value_id', 'stock', 'stock_status'],
        order: [['id', 'ASC']],
        transaction,
        lock: transaction.LOCK.UPDATE,
      })
      : [];

    return { products, variants, productQty, variantQty };
  }

  // ───────────── helpers ─────────────

  private async findWithRelations(
    id: number,
    { userId, includeHistory = false }: { userId?: number; includeHistory?: boolean } = {},
  ) {
    const order = await this.orderModel.findOne({
      where: userId !== undefined ? { id, user_id: userId } : { id },
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone', 'role'] },
        { model: OrderBilling, as: 'billing', attributes: { exclude: ['order_id'] } },
        {
          model: OrderPayment,
          as: 'payments',
          attributes: { exclude: ['order_id'] },
          separate: true,
          order: [['id', 'DESC']],
        },
        {
          model: OrderItem,
          as: 'items',
          attributes: { exclude: ['order_id'] },
          separate: true,
          order: [['id', 'ASC']],
        },
        ...(includeHistory ? [{
          model: OrderStatusHistory,
          as: 'histories',
          attributes: { exclude: ['order_id'] },
          separate: true,
          order: [['id', 'ASC']],
          include: [{ model: User, as: 'changer', attributes: ['id', 'name'] }],
        } satisfies Includeable] : []),
      ],
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  /**
   * Billing email already has an account (also a soft-deleted one, the email is unique) → reuse it.
   * Otherwise → new user with role "guest" and a random 4 digit password.
   */
  private async linkGuestUser(billing: OrderBilling, transaction: Transaction) {
    const email = billing.email.toLowerCase();
    const existing = await this.userModel.findOne({
      where: { email },
      paranoid: false,
      transaction,
    });
    if (existing) {
      if (existing.deleted_at) await existing.restore({ transaction });
      return { userId: existing.id, account: null };
    }

    const password = randomInt(100_000, 1_000_000).toString();
    const user = await this.userModel.create(
      {
        name: billing.name,
        email,
        phone: billing.phone,
        address: [billing.address, billing.thana, billing.district, billing.division].join(', '),
        role: Role.GUEST,
        password: await bcrypt.hash(password, SALT_ROUNDS),
      },
      { transaction },
    );

    return { userId: user.id, account: { name: billing.name, email, password } };
  }

  /** Mail failure must not undo the accept → log it (the user can still use "forgot password"). */
  private async sendGuestAccountMail({ name, email, password }: GuestAccount, orderId: number) {
    try {
      const settings = await this.settingModel.findByPk(SETTINGS_ID, { attributes: ['company_email'] });
      await this.mailerService.sendMail({
        to: email,
        subject: 'Your Baotaoo account',
        template: 'guest-account',
        context: {
          company_email: settings?.company_email ?? null, // "Contact us at …" (hidden when not set)
          name,
          email,
          password,
          order_no: toOrderNo(orderId),
          loginurl: `${this.mail.url}/login`,
          year: new Date().getFullYear(),
        },
      });
    } catch (error) {
      this.logger.error(`Guest account mail failed (order #${orderId})`, error as Error);
    }
  }

  /** Invoice mail on accept. Failure is only logged (the accept stays). */
  private async sendInvoiceMail(orderId: number) {
    try {
      const order = await this.findWithRelations(orderId);
      const billing = order.billing as OrderBilling;
      const items = (order.items ?? []) as OrderItem[];
      const settings = await this.settingModel.findByPk(SETTINGS_ID, { attributes: ['company_email'] });

      await this.mailerService.sendMail({
        to: billing.email,
        subject: `Invoice #${order.order_no} - Baotaoo`,
        template: 'order-invoice',
        context: {
          logo: `${this.mail.url}/logo.png`, // FRONTEND_URL/logo.png
          company: { ...COMPANY, email: settings?.company_email || COMPANY.email },
          order_no: order.order_no,
          date: formatDate(order.created_at),
          name: billing.name,
          phone: billing.phone,
          email: billing.email,
          address: [billing.address, billing.thana, billing.district, billing.division].join(', '),
          items: items.map((i) => ({
            name: i.name,
            options: i.options || '',
            quantity: i.quantity,
            price: money(i.price),
            total: money(Number(i.price) * i.quantity),
          })),
          delivery_charge: money(order.delivery_charge),
          total: money(order.total),
        },
      });
    } catch (error) {
      this.logger.error(`Invoice mail failed (order #${orderId})`, error as Error);
    }
  }
}

// ───────────── invoice mail helpers ─────────────

/** Same details as the site footer / printed invoice */
const COMPANY = {
  phone: '+880 1700-000000',
  email: 'baotaoo@gmail.com',
  address: 'Dhaka 1205, Bangladesh',
};

const money = (value: number | string) => `৳${Number(value).toLocaleString('en-US')}`;

function formatDate(date: Date) {
  return new Date(date).toLocaleString('en-US', {
    timeZone: 'Asia/Dhaka',
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

const isAdminRole = (role: Role) => role === Role.ADMIN || role === Role.SUPER_ADMIN;

/** Unit price paid: offer price when there is an offer. */
const unitPrice = (line: CartLine) => Number(line.offer_price ?? line.selling_price);

type StockRow = Product | ProductVariant;

function assertStock(name: string, row: StockRow, qty: number, variant = false) {
  const label = variant ? `${name} (selected option)` : name;
  const stock = row.stock ?? 0;
  if (row.stock_status === StockStatus.OUT_OF_STOCK || stock <= 0) {
    throw new BadRequestException(`${label} is out of stock`);
  }
  if (stock < qty) {
    throw new BadRequestException(`Only ${stock} left of ${label}`);
  }
}

/** stock - qty, reaches 0 → out of stock */
async function reduce(row: StockRow, qty: number, transaction: Transaction) {
  const stock = (row.stock ?? 0) - qty;
  await row.update(
    { stock, ...(stock <= 0 && { stock_status: StockStatus.OUT_OF_STOCK }) },
    { transaction },
  );
}

/** stock + qty, was 0 (out of stock because of orders) → in stock again */
async function restore(row: StockRow, qty: number, transaction: Transaction) {
  const wasEmpty = (row.stock ?? 0) <= 0;
  await row.update(
    { stock: (row.stock ?? 0) + qty, ...(wasEmpty && { stock_status: StockStatus.IN_STOCK }) },
    { transaction },
  );
}

/** "SB10000012" / "10000012" → 12 (null when the search is not an order number) */
function orderIdFromNo(search: string) {
  const match = /^(?:SB)?(\d{8,})$/i.exec(search.trim());
  const id = match ? Number(match[1]) - ORDER_NO_OFFSET : 0;
  return id > 0 ? id : null;
}
