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
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { PaginationQueryDto } from "../../common/dto/pagination-query.dto.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { AddFlashSaleProductDto } from "./dto/add-flash-sale-product.dto.js";
import { UpdateFlashSaleDto } from "./dto/update-flash-sale.dto.js";
import { FlashSaleService } from "./flash-sale.service.js";
let FlashSaleController = class FlashSaleController {
    constructor(flashSaleService) {
        this.flashSaleService = flashSaleService;
    }
    findPublic() {
        return this.flashSaleService.findPublic();
    }
    findAdmin(query) {
        return this.flashSaleService.findAdmin(query);
    }
    findSettings() {
        return this.flashSaleService.findSettings();
    }
    saveSettings(dto) {
        return this.flashSaleService.saveSettings(dto);
    }
    addProduct(dto) {
        return this.flashSaleService.addProduct(dto);
    }
    removeProduct(productId) {
        return this.flashSaleService.removeProduct(productId);
    }
};
__decorate([
    Public(),
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FlashSaleController.prototype, "findPublic", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Get('admin'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], FlashSaleController.prototype, "findAdmin", null);
__decorate([
    Public(),
    Get('settings'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FlashSaleController.prototype, "findSettings", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Put('settings'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UpdateFlashSaleDto]),
    __metadata("design:returntype", void 0)
], FlashSaleController.prototype, "saveSettings", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Post('products'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AddFlashSaleProductDto]),
    __metadata("design:returntype", void 0)
], FlashSaleController.prototype, "addProduct", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Delete('products/:productId'),
    __param(0, Param('productId', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], FlashSaleController.prototype, "removeProduct", null);
FlashSaleController = __decorate([
    ApiTags('Flash Sale'),
    Controller('flash-sale'),
    __metadata("design:paramtypes", [FlashSaleService])
], FlashSaleController);
export { FlashSaleController };
//# sourceMappingURL=flash-sale.controller.js.map