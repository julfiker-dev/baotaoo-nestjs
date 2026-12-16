import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Role } from '@/common/constants/role.enum';
import { Order } from '@/modules/orders/models/order.model';
import { OrderBilling } from '@/modules/orders/models/order-billing.model';
import { OrderItem } from '@/modules/orders/models/order-item.model';
import { OrderStatus } from '@/modules/orders/order.constants';
import { Product } from '@/modules/products/models/product.model';
import { ProductVariant } from '@/modules/products/models/product-variant.model';
import { User } from '@/modules/users/models/user.model';
import type { QueryDashboardDto } from './dto/query-dashboard.dto';

/** Store time zone: Dhaka is UTC+6 all year (no DST) */
const TZ_OFFSET_MS = 6 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Rules used by every number here:
 * - cancelled orders are left out of sales, profit and top products
 * - sales  = order total (items + delivery charge)
 * - profit = Σ (unit price paid − purchase price) × quantity  (delivery charge is not profit)
 * - purchase price = the variant's purchase price when the chosen option has its own price, else the product's
 */
@Injectable()
export class DashboardService {
  constructor(
    @InjectModel(Order) private readonly orderModel: typeof Order,
    @InjectModel(OrderItem) private readonly itemModel: typeof OrderItem,
    @InjectModel(Product) private readonly productModel: typeof Product,
    @InjectModel(User) private readonly userModel: typeof User,
  ) {}

  async stats(query: QueryDashboardDto) {
    const { start, end } = toRange(query);
    // orders trend: the picked range, or by default the last 7 days (today included)
    const hasRange = !!(query.from || query.to);
    const trend = hasRange ? { start, end } : lastDays(7);

    const [orders, items, totalCustomers, activeProducts, trendOrders] = await Promise.all([
      this.orderModel.findAll({
        where: { created_at: { [Op.gte]: start, [Op.lt]: end } },
        attributes: ['total', 'status', 'created_at'],
      }),
      this.soldItems(start, end),
      this.userModel.count({ where: { role: [Role.CUSTOMER, Role.GUEST] } }),
      this.productModel.count({ where: { is_active: true } }),
      hasRange
        ? null
        : this.orderModel.findAll({
            where: { created_at: { [Op.gte]: trend.start, [Op.lt]: trend.end } },
            attributes: ['created_at'],
          }),
    ]);

    // one row per day in the range, so empty days still show as 0
    const days = new Map<string, { date: string; sales: number; profit: number }>();
    for (const date of dayList(start, end)) days.set(date, { date, sales: 0, profit: 0 });

    const trendDays = new Map(dayList(trend.start, trend.end).map((date) => [date, { date, orders: 0 }]));
    for (const o of trendOrders ?? orders) {
      const day = trendDays.get(toDay(o.created_at));
      if (day) day.orders += 1;
    }

    // every status starts at 0 so the client always gets the full list
    const orderStatus = Object.fromEntries(Object.values(OrderStatus).map((s) => [s, 0])) as Record<
      OrderStatus,
      number
    >;
    let revenue = 0;

    for (const o of orders) {
      orderStatus[o.status] += 1;
      if (o.status === OrderStatus.CANCELLED) continue;
      revenue += Number(o.total);
      const day = days.get(toDay(o.created_at));
      if (day) day.sales += Number(o.total);
    }
    for (const i of items) {
      const day = days.get(toDay(i.created_at));
      if (day) day.profit += i.profit;
    }

    const chart = [...days.values()].map((d) => ({ ...d, sales: round(d.sales), profit: round(d.profit) }));

    return {
      message: 'Dashboard stats fetched successfully',
      data: {
        from: toDay(start),
        to: toDay(new Date(end.getTime() - 1)),
        total_revenue: round(revenue),
        total_profit: round(items.reduce((s, i) => s + i.profit, 0)),
        total_orders: orders.length,
        total_customers: totalCustomers,
        active_products: activeProducts,
        order_status: orderStatus,
        orders_trend: [...trendDays.values()],
        chart,
      },
    };
  }

  async recentOrders() {
    const orders = await this.orderModel.findAll({
      attributes: ['id', 'order_no', 'total', 'status', 'type', 'created_at'],
      include: [{ model: OrderBilling, as: 'billing', attributes: ['name', 'phone'] }],
      order: [['created_at', 'DESC']],
      limit: 5,
    });

    return { message: 'Recent orders fetched successfully', data: orders };
  }

  async topProducts(query: QueryDashboardDto) {
    const { start, end } = toRange(query);
    const items = await this.soldItems(start, end);

    const byProduct = new Map<
      string,
      { product_id: number | null; name: string; image: string | null; sold: number; revenue: number; profit: number }
    >();
    for (const i of items) {
      // product removed for good (product_id = null) → group by its saved name
      const key = i.product_id ? `p${i.product_id}` : `n${i.name}`;
      const row = byProduct.get(key) ?? {
        product_id: i.product_id,
        name: i.name,
        image: i.image,
        sold: 0,
        revenue: 0,
        profit: 0,
      };
      row.sold += i.quantity;
      row.revenue += i.revenue;
      row.profit += i.profit;
      byProduct.set(key, row);
    }

    const data = [...byProduct.values()]
      .sort((a, b) => b.sold - a.sold || b.revenue - a.revenue)
      .slice(0, 5)
      .map((r) => ({ ...r, revenue: round(r.revenue), profit: round(r.profit) }));

    return { message: 'Top products fetched successfully', data };
  }

  // ───────────── helpers ─────────────

  /** Items of non-cancelled orders in the range, each with its revenue and profit */
  private async soldItems(start: Date, end: Date) {
    const items = await this.itemModel.findAll({
      attributes: ['product_id', 'value_ids', 'quantity', 'price', 'name', 'image'],
      include: [
        {
          model: Order,
          as: 'order',
          attributes: ['created_at'],
          required: true,
          where: {
            status: { [Op.ne]: OrderStatus.CANCELLED },
            created_at: { [Op.gte]: start, [Op.lt]: end },
          },
        },
      ],
    });

    const productIds = [...new Set(items.map((i) => i.product_id).filter((id): id is number => !!id))];
    const products = productIds.length
      ? await this.productModel.findAll({
          where: { id: productIds },
          attributes: ['id', 'purchase_price'],
          include: [
            {
              model: ProductVariant,
              as: 'variants',
              attributes: ['id', 'variation_value_id', 'purchase_price', 'selling_price'],
            },
          ],
          paranoid: false, // soft-deleted products still have a cost
        })
      : [];
    const productMap = new Map(products.map((p) => [p.id, p]));

    return items.map((i) => {
      const quantity = Number(i.quantity);
      const price = Number(i.price);
      const cost = costOf(i.product_id ? productMap.get(i.product_id) : undefined, i.value_ids);
      return {
        product_id: i.product_id,
        name: i.name,
        image: i.image,
        quantity,
        created_at: i.order.created_at as Date,
        revenue: price * quantity,
        profit: (price - cost) * quantity,
      };
    });
  }
}

/**
 * Unit purchase price for an order line.
 * Same rule as the price: the chosen option whose variant has its own price wins,
 * and its purchase price is used (falls back to the product's purchase price).
 */
function costOf(product: Product | undefined, valueIds: string): number {
  if (!product) return 0; // product removed for good → cost unknown
  const ids = valueIds ? valueIds.split(',').map(Number) : [];
  const priced = (product.variants ?? [])
    .filter((v) => ids.includes(v.variation_value_id) && v.selling_price != null && v.purchase_price != null)
    .sort((a, b) => a.id - b.id);
  const variant = priced[priced.length - 1];
  return Number(variant?.purchase_price ?? product.purchase_price ?? 0);
}

/** from/to (Dhaka dates) → UTC [start, end). Default: this month so far. */
function toRange({ from, to }: QueryDashboardDto) {
  const today = toDay(new Date());
  const toDate = (to ?? today).slice(0, 10);
  const fromDate = (from ?? `${today.slice(0, 7)}-01`).slice(0, 10);
  const [a, b] = fromDate <= toDate ? [fromDate, toDate] : [toDate, fromDate];

  const start = new Date(Date.parse(`${a}T00:00:00Z`) - TZ_OFFSET_MS);
  const end = new Date(Date.parse(`${b}T00:00:00Z`) - TZ_OFFSET_MS + DAY_MS);
  return { start, end };
}

/** The last `n` Dhaka days up to and including today, as UTC [start, end) */
function lastDays(n: number) {
  const { end } = toRange({});
  return { start: new Date(end.getTime() - n * DAY_MS), end };
}

/** Every Dhaka day in [start, end) → ["YYYY-MM-DD", …] */
function dayList(start: Date, end: Date) {
  const list: string[] = [];
  for (let t = start.getTime(); t < end.getTime(); t += DAY_MS) list.push(toDay(new Date(t)));
  return list;
}

/** UTC date → "YYYY-MM-DD" in Dhaka time */
const toDay = (d: Date | string) => new Date(new Date(d).getTime() + TZ_OFFSET_MS).toISOString().slice(0, 10);

const round = (n: number) => Math.round(n * 100) / 100;
