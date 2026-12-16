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
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Query } from '@nestjs/common';
import { ApiNotFoundResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { AdjustStockDto } from "./dto/adjust-stock.dto.js";
import { InventoryFilterDto, QueryInventoryDto } from "./dto/query-inventory.dto.js";
import { InventoryService } from "./inventory.service.js";
let InventoryController = class InventoryController {
    constructor(inventoryService) {
        this.inventoryService = inventoryService;
    }
    findAll(query) {
        return this.inventoryService.findAll(query);
    }
    summary(query) {
        return this.inventoryService.summary(query);
    }
    adjustProduct(id, dto) {
        return this.inventoryService.adjustProduct(id, dto);
    }
    adjustVariant(id, dto) {
        return this.inventoryService.adjustVariant(id, dto);
    }
};
__decorate([
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryInventoryDto]),
    __metadata("design:returntype", void 0)
], InventoryController.prototype, "findAll", null);
__decorate([
    Get('summary'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [InventoryFilterDto]),
    __metadata("design:returntype", void 0)
], InventoryController.prototype, "summary", null);
__decorate([
    Patch('products/:id/stock'),
    ApiParam({ name: 'id', example: '25' }),
    ApiNotFoundResponse({ description: 'Product not found' }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, AdjustStockDto]),
    __metadata("design:returntype", void 0)
], InventoryController.prototype, "adjustProduct", null);
__decorate([
    Patch('variants/:id/stock'),
    ApiParam({ name: 'id', example: '28' }),
    ApiNotFoundResponse({ description: 'Variant not found' }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, AdjustStockDto]),
    __metadata("design:returntype", void 0)
], InventoryController.prototype, "adjustVariant", null);
InventoryController = __decorate([
    ApiTags('Inventory'),
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Controller('inventory'),
    __metadata("design:paramtypes", [InventoryService])
], InventoryController);
export { InventoryController };
//# sourceMappingURL=inventory.controller.js.map