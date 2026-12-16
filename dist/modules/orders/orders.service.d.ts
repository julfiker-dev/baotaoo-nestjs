import type { ConfigType } from '@nestjs/config';
import { MailerService } from '@nestjs-modules/mailer';
import { Sequelize } from 'sequelize-typescript';
import type { AuthUser } from "../../common/interfaces/jwt-payload.interface";
import { mailConfig } from "../../config/configuration";
import { CartService } from "../cart/cart.service";
import { ProductVariant } from "../products/models/product-variant.model";
import { Product } from "../products/models/product.model";
import { Setting } from "../settings/models/setting.model";
import { User } from "../users/models/user.model";
import type { CreateGuestOrderDto, CreateOrderDto } from './dto/create-order.dto';
import type { QueryOrderDto, UpdateOrderStatusDto } from './dto/query-order.dto';
import { OrderBilling } from './models/order-billing.model';
import { OrderItem } from './models/order-item.model';
import { OrderPayment } from './models/order-payment.model';
import { OrderStatusHistory } from './models/order-status-history.model';
import { Order } from './models/order.model';
export declare class OrdersService {
    private readonly orderModel;
    private readonly itemModel;
    private readonly billingModel;
    private readonly paymentModel;
    private readonly historyModel;
    private readonly userModel;
    private readonly settingModel;
    private readonly productModel;
    private readonly variantModel;
    private readonly cartService;
    private readonly mailerService;
    private readonly sequelize;
    private readonly mail;
    private readonly logger;
    constructor(orderModel: typeof Order, itemModel: typeof OrderItem, billingModel: typeof OrderBilling, paymentModel: typeof OrderPayment, historyModel: typeof OrderStatusHistory, userModel: typeof User, settingModel: typeof Setting, productModel: typeof Product, variantModel: typeof ProductVariant, cartService: CartService, mailerService: MailerService, sequelize: Sequelize, mail: ConfigType<typeof mailConfig>);
    create(userId: number, dto: CreateOrderDto): Promise<{
        message: string;
        data: Order;
    }>;
    createGuest({ items, ...dto }: CreateGuestOrderDto): Promise<{
        message: string;
        data: Order;
    }>;
    private place;
    findAll(user: AuthUser, { page, limit, search, status, type }: QueryOrderDto): Promise<{
        message: string;
        data: Order[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(user: AuthUser, id: number): Promise<{
        message: string;
        data: Order;
    }>;
    updateStatus(id: number, adminId: number, { status, cancel_reason }: UpdateOrderStatusDto): Promise<{
        message: string;
        data: Order;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
    private takeStock;
    private returnStock;
    private lockStock;
    private findWithRelations;
    private linkGuestUser;
    private sendGuestAccountMail;
    private sendInvoiceMail;
}
