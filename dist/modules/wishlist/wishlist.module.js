var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { FlashSaleModule } from "../flash-sale/flash-sale.module.js";
import { Product } from "../products/models/product.model.js";
import { Wishlist } from "./models/wishlist.model.js";
import { WishlistController } from "./wishlist.controller.js";
import { WishlistService } from "./wishlist.service.js";
let WishlistModule = class WishlistModule {
};
WishlistModule = __decorate([
    Module({
        imports: [SequelizeModule.forFeature([Wishlist, Product]), FlashSaleModule],
        controllers: [WishlistController],
        providers: [WishlistService],
    })
], WishlistModule);
export { WishlistModule };
//# sourceMappingURL=wishlist.module.js.map