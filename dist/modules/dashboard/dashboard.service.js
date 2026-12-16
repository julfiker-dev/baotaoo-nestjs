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
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Role } from "../../common/constants/role.enum.js";
import { Order } from "../orders/models/order.model.js";
import { OrderBilling } from "../orders/models/order-billing.model.js";
import { OrderItem } from "../orders/models/order-item.model.js";
import { OrderStatus } from "../orders/order.constants.js";
import { Product } from "../products/models/product.model.js";
import { ProductVariant } from "../products/models/product-variant.model.js";
import { User } from "../users/models/user.model.js";
const TZ_OFFSET_MS = 6 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
let DashboardService = class DashboardService {
    constructor(orderModel, itemModel, productModel, userModel) {
        this.orderModel = orderModel;
        this.itemModel = itemModel;
        this.productModel = productModel;
        this.userModel = userModel;
    }
    async stats(query) {
        const { start, end } = toRange(query);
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
        const days = new Map();
        for (const date of dayList(start, end))
            days.set(date, { date, sales: 0, profit: 0 });
        const trendDays = new Map(dayList(trend.start, trend.end).map((date) => [date, { date, orders: 0 }]));
        for (const o of trendOrders ?? orders) {
            const day = trendDays.get(toDay(o.created_at));
            if (day)
                day.orders += 1;
        }
        const orderStatus = Object.fromEntries(Object.values(OrderStatus).map((s) => [s, 0]));
        let revenue = 0;
        for (const o of orders) {
            orderStatus[o.status] += 1;
            if (o.status === OrderStatus.CANCELLED)
                continue;
            revenue += Number(o.total);
            const day = days.get(toDay(o.created_at));
            if (day)
                day.sales += Number(o.total);
        }
        for (const i of items) {
            const day = days.get(toDay(i.created_at));
            if (day)
                day.profit += i.profit;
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
    async topProducts(query) {
        const { start, end } = toRange(query);
        const items = await this.soldItems(start, end);
        const byProduct = new Map();
        for (const i of items) {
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
    async soldItems(start, end) {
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
        const productIds = [...new Set(items.map((i) => i.product_id).filter((id) => !!id))];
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
                paranoid: false,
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
                created_at: i.order.created_at,
                revenue: price * quantity,
                profit: (price - cost) * quantity,
            };
        });
    }
};
DashboardService = __decorate([
    Injectable(),
    __param(0, InjectModel(Order)),
    __param(1, InjectModel(OrderItem)),
    __param(2, InjectModel(Product)),
    __param(3, InjectModel(User)),
    __metadata("design:paramtypes", [Object, Object, Object, Object])
], DashboardService);
export { DashboardService };
function costOf(product, valueIds) {
    if (!product)
        return 0;
    const ids = valueIds ? valueIds.split(',').map(Number) : [];
    const priced = (product.variants ?? [])
        .filter((v) => ids.includes(v.variation_value_id) && v.selling_price != null && v.purchase_price != null)
        .sort((a, b) => a.id - b.id);
    const variant = priced[priced.length - 1];
    return Number(variant?.purchase_price ?? product.purchase_price ?? 0);
}
function toRange({ from, to }) {
    const today = toDay(new Date());
    const toDate = (to ?? today).slice(0, 10);
    const fromDate = (from ?? `${today.slice(0, 7)}-01`).slice(0, 10);
    const [a, b] = fromDate <= toDate ? [fromDate, toDate] : [toDate, fromDate];
    const start = new Date(Date.parse(`${a}T00:00:00Z`) - TZ_OFFSET_MS);
    const end = new Date(Date.parse(`${b}T00:00:00Z`) - TZ_OFFSET_MS + DAY_MS);
    return { start, end };
}
function lastDays(n) {
    const { end } = toRange({});
    return { start: new Date(end.getTime() - n * DAY_MS), end };
}
function dayList(start, end) {
    const list = [];
    for (let t = start.getTime(); t < end.getTime(); t += DAY_MS)
        list.push(toDay(new Date(t)));
    return list;
}
const toDay = (d) => new Date(new Date(d).getTime() + TZ_OFFSET_MS).toISOString().slice(0, 10);
const round = (n) => Math.round(n * 100) / 100;
//# sourceMappingURL=dashboard.service.js.map