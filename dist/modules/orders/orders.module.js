var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { CartModule } from "../cart/cart.module.js";
import { ProductVariant } from "../products/models/product-variant.model.js";
import { Product } from "../products/models/product.model.js";
import { Setting } from "../settings/models/setting.model.js";
import { User } from "../users/models/user.model.js";
import { OrderBilling } from "./models/order-billing.model.js";
import { OrderItem } from "./models/order-item.model.js";
import { OrderPayment } from "./models/order-payment.model.js";
import { OrderStatusHistory } from "./models/order-status-history.model.js";
import { Order } from "./models/order.model.js";
import { OrdersController } from "./orders.controller.js";
import { OrdersService } from "./orders.service.js";
let OrdersModule = class OrdersModule {
};
OrdersModule = __decorate([
    Module({
        imports: [
            SequelizeModule.forFeature([
                Order,
                OrderItem,
                OrderBilling,
                OrderPayment,
                OrderStatusHistory,
                User,
                Setting,
                Product,
                ProductVariant,
            ]),
            CartModule,
        ],
        controllers: [OrdersController],
        providers: [OrdersService],
        exports: [OrdersService],
    })
], OrdersModule);
export { OrdersModule };
//# sourceMappingURL=orders.module.js.map