var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Brand } from "../brands/models/brand.model.js";
import { Category } from "../categories/models/category.model.js";
import { Product } from "../products/models/product.model.js";
import { CommonController } from "./common.controller.js";
import { CommonService } from "./common.service.js";
let CommonModule = class CommonModule {
};
CommonModule = __decorate([
    Module({
        imports: [SequelizeModule.forFeature([Brand, Category, Product])],
        controllers: [CommonController],
        providers: [CommonService],
    })
], CommonModule);
export { CommonModule };
//# sourceMappingURL=common.module.js.map