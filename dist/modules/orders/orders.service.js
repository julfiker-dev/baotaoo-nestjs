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
var OrdersService_1;
import { randomInt } from 'node:crypto';
import { BadRequestException, Inject, Injectable, Logger, NotFoundException, } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { MailerService } from '@nestjs-modules/mailer';
import bcrypt from 'bcryptjs';
import { Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Role } from "../../common/constants/role.enum.js";
import { throwFieldError } from "../../common/utils/app-error.js";
import { paginationMeta, paginationOptions } from "../../common/utils/pagination.util.js";
import { mailConfig } from "../../config/configuration.js";
import { CartService } from "../cart/cart.service.js";
import { StockStatus } from "../products/product.constants.js";
import { ProductVariant } from "../products/models/product-variant.model.js";
import { Product } from "../products/models/product.model.js";
import { SETTINGS_ID, Setting } from "../settings/models/setting.model.js";
import { User } from "../users/models/user.model.js";
import { OrderBilling } from "./models/order-billing.model.js";
import { OrderItem } from "./models/order-item.model.js";
import { OrderPayment } from "./models/order-payment.model.js";
import { OrderStatusHistory } from "./models/order-status-history.model.js";
import { Order } from "./models/order.model.js";
import { ORDER_NO_OFFSET, OrderStatus, OrderType, PaymentMethod, PaymentStatus, toOrderNo, } from "./order.constants.js";
const SALT_ROUNDS = 10;
let OrdersService = OrdersService_1 = class OrdersService {
    constructor(orderModel, itemModel, billingModel, paymentModel, historyModel, userModel, settingModel, productModel, variantModel, cartService, mailerService, sequelize, mail) {
        this.orderModel = orderModel;
        this.itemModel = itemModel;
        this.billingModel = billingModel;
        this.paymentModel = paymentModel;
        this.historyModel = historyModel;
        this.userModel = userModel;
        this.settingModel = settingModel;
        this.productModel = productModel;
        this.variantModel = variantModel;
        this.cartService = cartService;
        this.mailerService = mailerService;
        this.sequelize = sequelize;
        this.mail = mail;
        this.logger = new Logger(OrdersService_1.name);
    }
    async create(userId, dto) {
        const { data: lines } = await this.cartService.findAll(userId);
        const order = await this.place(lines, dto, userId);
        await this.cartService.clear(userId);
        return { message: 'Order placed successfully', data: order };
    }
    async createGuest({ items, ...dto }) {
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
    async place(lines, dto, userId) {
        if (!lines.length)
            throw new BadRequestException('Cart is empty');
        const subtotal = lines.reduce((sum, l) => sum + unitPrice(l) * l.quantity, 0);
        const settings = await this.settingModel.findByPk(SETTINGS_ID);
        if (!settings)
            throw new BadRequestException('Delivery charge is not set');
        const delivery_charge = Number(dto.division.trim().toLowerCase() === 'dhaka'
            ? settings.inside_dhaka
            : settings.outside_dhaka);
        const total = subtotal + delivery_charge;
        const orderId = await this.sequelize.transaction(async (transaction) => {
            await this.takeStock(lines, transaction);
            const order = await this.orderModel.create({
                user_id: userId,
                type: userId ? OrderType.CUSTOMER : OrderType.GUEST,
                subtotal,
                delivery_charge,
                total,
                status: OrderStatus.PENDING,
            }, { transaction });
            await this.billingModel.create({
                order_id: order.id,
                name: dto.name.trim(),
                phone: dto.phone,
                email: dto.email.trim().toLowerCase(),
                address: dto.address.trim(),
                division: dto.division.trim(),
                district: dto.district.trim(),
                thana: dto.thana.trim(),
                note: dto.note?.trim() || null,
            }, { transaction });
            await this.paymentModel.create({
                order_id: order.id,
                method: dto.payment_method ?? PaymentMethod.COD,
                amount: total,
                status: PaymentStatus.UNPAID,
            }, { transaction });
            await this.itemModel.bulkCreate(lines.map((l) => ({
                order_id: order.id,
                product_id: l.product_id,
                value_ids: l.value_ids.join(','),
                quantity: l.quantity,
                name: l.product.name,
                slug: l.product.slug ?? null,
                image: l.image ?? null,
                options: l.options
                    .map((o) => `${o.name}: ${o.label}`)
                    .join(' · '),
                price: unitPrice(l),
                flash_offer: l.flash_offer ?? null,
            })), { transaction });
            await this.historyModel.create({ order_id: order.id, status: OrderStatus.PENDING }, { transaction });
            return order.id;
        });
        return this.findWithRelations(orderId);
    }
    async findAll(user, { page, limit, search, status, type }) {
        const admin = isAdminRole(user.role);
        const where = [];
        if (!admin)
            where.push({ user_id: Number(user.sub) });
        if (status)
            where.push({ status });
        if (admin && type)
            where.push({ type });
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
            }
            else {
                where.push({ id: id ?? -1 });
            }
        }
        const include = [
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
                        Sequelize.literal('(SELECT COUNT(*) FROM order_items WHERE order_items.order_id = `Order`.`id`)'),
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
    async findOne(user, id) {
        const admin = isAdminRole(user.role);
        const userId = admin ? undefined : Number(user.sub);
        return {
            message: 'Order fetched successfully',
            data: await this.findWithRelations(id, { userId, includeHistory: admin }),
        };
    }
    async updateStatus(id, adminId, { status, cancel_reason }) {
        const note = cancel_reason?.trim() || null;
        if (status === OrderStatus.CANCELLED && !note) {
            throw new BadRequestException('Cancel reason is required');
        }
        let account = null;
        await this.sequelize.transaction(async (transaction) => {
            const order = await this.orderModel.findByPk(id, {
                include: [{ model: OrderBilling, as: 'billing' }],
                transaction,
                lock: transaction.LOCK.UPDATE,
            });
            if (!order)
                throw new NotFoundException('Order not found');
            if (order.status === status) {
                throw new BadRequestException(`Order is already ${status}`);
            }
            if (status === OrderStatus.ACCEPTED && order.type === OrderType.GUEST && !order.user_id) {
                const result = await this.linkGuestUser(order.billing, transaction);
                await order.update({ user_id: result.userId }, { transaction });
                account = result.account;
            }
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
                if (status === OrderStatus.CANCELLED)
                    await this.returnStock(lines, transaction);
                else
                    await this.takeStock(lines, transaction);
            }
            await order.update({ status }, { transaction });
            await this.historyModel.create({
                order_id: order.id,
                status,
                note: status === OrderStatus.CANCELLED ? note : null,
                changed_by: adminId,
            }, { transaction });
        });
        const guest = account;
        if (guest)
            setImmediate(() => void this.sendGuestAccountMail(guest, id));
        if (status === OrderStatus.ACCEPTED)
            setImmediate(() => void this.sendInvoiceMail(id));
        return {
            message: 'Order status updated',
            data: await this.findWithRelations(id, { includeHistory: true }),
        };
    }
    async remove(id) {
        const deleted = await this.orderModel.destroy({ where: { id } });
        if (!deleted)
            throw new NotFoundException('Order not found');
        return { message: 'Order deleted successfully', data: null };
    }
    async takeStock(lines, transaction) {
        const { products, variants, productQty, variantQty } = await this.lockStock(lines, transaction);
        for (const [id, qty] of productQty) {
            const product = products.find((p) => p.id === id);
            if (!product)
                throw new BadRequestException('A product in the cart is no longer available');
            assertStock(product.name, product, qty);
        }
        for (const [valueId, qty] of variantQty) {
            const variant = variants.find((v) => v.variation_value_id === valueId);
            if (!variant)
                continue;
            const name = products.find((p) => p.id === variant.product_id)?.name ?? 'Product';
            assertStock(name, variant, qty, true);
        }
        for (const product of products)
            await reduce(product, productQty.get(product.id), transaction);
        for (const variant of variants) {
            await reduce(variant, variantQty.get(variant.variation_value_id), transaction);
        }
    }
    async returnStock(lines, transaction) {
        const { products, variants, productQty, variantQty } = await this.lockStock(lines, transaction);
        for (const product of products)
            await restore(product, productQty.get(product.id), transaction);
        for (const variant of variants) {
            await restore(variant, variantQty.get(variant.variation_value_id), transaction);
        }
    }
    async lockStock(lines, transaction) {
        const productQty = new Map();
        const variantQty = new Map();
        for (const { product_id, value_ids, quantity } of lines) {
            if (!product_id)
                continue;
            productQty.set(product_id, (productQty.get(product_id) ?? 0) + quantity);
            for (const valueId of value_ids)
                variantQty.set(valueId, (variantQty.get(valueId) ?? 0) + quantity);
        }
        const productIds = [...productQty.keys()];
        const products = productIds.length
            ? await this.productModel.findAll({
                where: { id: productIds },
                attributes: ['id', 'name', 'stock', 'stock_status'],
                order: [['id', 'ASC']],
                transaction,
                lock: transaction.LOCK.UPDATE,
            })
            : [];
        const variants = variantQty.size
            ? await this.variantModel.findAll({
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
    async findWithRelations(id, { userId, includeHistory = false } = {}) {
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
                    }] : []),
            ],
        });
        if (!order)
            throw new NotFoundException('Order not found');
        return order;
    }
    async linkGuestUser(billing, transaction) {
        const email = billing.email.toLowerCase();
        const existing = await this.userModel.findOne({
            where: { email },
            paranoid: false,
            transaction,
        });
        if (existing) {
            if (existing.deleted_at)
                await existing.restore({ transaction });
            return { userId: existing.id, account: null };
        }
        const password = randomInt(100_000, 1_000_000).toString();
        const user = await this.userModel.create({
            name: billing.name,
            email,
            phone: billing.phone,
            address: [billing.address, billing.thana, billing.district, billing.division].join(', '),
            role: Role.GUEST,
            password: await bcrypt.hash(password, SALT_ROUNDS),
        }, { transaction });
        return { userId: user.id, account: { name: billing.name, email, password } };
    }
    async sendGuestAccountMail({ name, email, password }, orderId) {
        try {
            const settings = await this.settingModel.findByPk(SETTINGS_ID, { attributes: ['company_email'] });
            await this.mailerService.sendMail({
                to: email,
                subject: 'Your Baotaoo account',
                template: 'guest-account',
                context: {
                    company_email: settings?.company_email ?? null,
                    name,
                    email,
                    password,
                    order_no: toOrderNo(orderId),
                    loginurl: `${this.mail.url}/login`,
                    year: new Date().getFullYear(),
                },
            });
        }
        catch (error) {
            this.logger.error(`Guest account mail failed (order #${orderId})`, error);
        }
    }
    async sendInvoiceMail(orderId) {
        try {
            const order = await this.findWithRelations(orderId);
            const billing = order.billing;
            const items = (order.items ?? []);
            const settings = await this.settingModel.findByPk(SETTINGS_ID, { attributes: ['company_email'] });
            await this.mailerService.sendMail({
                to: billing.email,
                subject: `Invoice #${order.order_no} - Baotaoo`,
                template: 'order-invoice',
                context: {
                    logo: `${this.mail.url}/logo.png`,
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
        }
        catch (error) {
            this.logger.error(`Invoice mail failed (order #${orderId})`, error);
        }
    }
};
OrdersService = OrdersService_1 = __decorate([
    Injectable(),
    __param(0, InjectModel(Order)),
    __param(1, InjectModel(OrderItem)),
    __param(2, InjectModel(OrderBilling)),
    __param(3, InjectModel(OrderPayment)),
    __param(4, InjectModel(OrderStatusHistory)),
    __param(5, InjectModel(User)),
    __param(6, InjectModel(Setting)),
    __param(7, InjectModel(Product)),
    __param(8, InjectModel(ProductVariant)),
    __param(12, Inject(mailConfig.KEY)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, Object, Object, Object, Object, CartService,
        MailerService,
        Sequelize, void 0])
], OrdersService);
export { OrdersService };
const COMPANY = {
    phone: '+880 1700-000000',
    email: 'baotaoo@gmail.com',
    address: 'Dhaka 1205, Bangladesh',
};
const money = (value) => `৳${Number(value).toLocaleString('en-US')}`;
function formatDate(date) {
    return new Date(date).toLocaleString('en-US', {
        timeZone: 'Asia/Dhaka',
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}
const isAdminRole = (role) => role === Role.ADMIN || role === Role.SUPER_ADMIN;
const unitPrice = (line) => Number(line.offer_price ?? line.selling_price);
function assertStock(name, row, qty, variant = false) {
    const label = variant ? `${name} (selected option)` : name;
    const stock = row.stock ?? 0;
    if (row.stock_status === StockStatus.OUT_OF_STOCK || stock <= 0) {
        throw new BadRequestException(`${label} is out of stock`);
    }
    if (stock < qty) {
        throw new BadRequestException(`Only ${stock} left of ${label}`);
    }
}
async function reduce(row, qty, transaction) {
    const stock = (row.stock ?? 0) - qty;
    await row.update({ stock, ...(stock <= 0 && { stock_status: StockStatus.OUT_OF_STOCK }) }, { transaction });
}
async function restore(row, qty, transaction) {
    const wasEmpty = (row.stock ?? 0) <= 0;
    await row.update({ stock: (row.stock ?? 0) + qty, ...(wasEmpty && { stock_status: StockStatus.IN_STOCK }) }, { transaction });
}
function orderIdFromNo(search) {
    const match = /^(?:SB)?(\d{8,})$/i.exec(search.trim());
    const id = match ? Number(match[1]) - ORDER_NO_OFFSET : 0;
    return id > 0 ? id : null;
}
//# sourceMappingURL=orders.service.js.map