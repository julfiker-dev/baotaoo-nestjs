var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Newsletter } from "../newsletter/models/newsletter.model.js";
import { Product } from "../products/models/product.model.js";
import { Setting } from "../settings/models/setting.model.js";
import { FlashSaleController } from "./flash-sale.controller.js";
import { FlashSaleService } from "./flash-sale.service.js";
import { FlashSaleProduct } from "./models/flash-sale-product.model.js";
import { FlashSale } from "./models/flash-sale.model.js";
let FlashSaleModule = class FlashSaleModule {
};
FlashSaleModule = __decorate([
    Module({
        imports: [SequelizeModule.forFeature([FlashSale, FlashSaleProduct, Product, Newsletter, Setting])],
        controllers: [FlashSaleController],
        providers: [FlashSaleService],
        exports: [FlashSaleService],
    })
], FlashSaleModule);
export { FlashSaleModule };
//# sourceMappingURL=flash-sale.module.js.map