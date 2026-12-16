var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Order } from "../orders/models/order.model.js";
import { OrderBilling } from "../orders/models/order-billing.model.js";
import { OrderItem } from "../orders/models/order-item.model.js";
import { Product } from "../products/models/product.model.js";
import { ProductVariant } from "../products/models/product-variant.model.js";
import { User } from "../users/models/user.model.js";
import { DashboardController } from "./dashboard.controller.js";
import { DashboardService } from "./dashboard.service.js";
let DashboardModule = class DashboardModule {
};
DashboardModule = __decorate([
    Module({
        imports: [SequelizeModule.forFeature([Order, OrderBilling, OrderItem, Product, ProductVariant, User])],
        controllers: [DashboardController],
        providers: [DashboardService],
    })
], DashboardModule);
export { DashboardModule };
//# sourceMappingURL=dashboard.module.js.map