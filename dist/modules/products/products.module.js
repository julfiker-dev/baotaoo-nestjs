var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { FlashSaleModule } from "../flash-sale/flash-sale.module.js";
import { Category } from "../categories/models/category.model.js";
import { Product } from "./models/product.model.js";
import { ProductImage } from "./models/product-image.model.js";
import { ProductRelated } from "./models/product-related.model.js";
import { ProductVariant } from "./models/product-variant.model.js";
import { ProductVariation } from "./models/product-variation.model.js";
import { ProductVariationValue } from "./models/product-variation-value.model.js";
import { ProductsController } from "./products.controller.js";
import { ProductsService } from "./products.service.js";
let ProductsModule = class ProductsModule {
};
ProductsModule = __decorate([
    Module({
        imports: [
            SequelizeModule.forFeature([
                Product,
                ProductImage,
                ProductVariation,
                ProductVariationValue,
                ProductVariant,
                ProductRelated,
                Category,
            ]),
            FlashSaleModule,
        ],
        controllers: [ProductsController],
        providers: [ProductsService],
    })
], ProductsModule);
export { ProductsModule };
//# sourceMappingURL=products.module.js.map