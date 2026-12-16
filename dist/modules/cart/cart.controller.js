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
import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { CurrentUser } from "../../common/decorators/current-user.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { CartItemDto, GuestCartDto, UpdateCartQuantityDto } from "./dto/cart-item.dto.js";
import { CartService } from "./cart.service.js";
let CartController = class CartController {
    constructor(cartService) {
        this.cartService = cartService;
    }
    findAll(userId) {
        return this.cartService.findAll(Number(userId));
    }
    add(userId, dto) {
        return this.cartService.add(Number(userId), dto);
    }
    updateQuantity(userId, id, dto) {
        return this.cartService.updateQuantity(Number(userId), id, dto);
    }
    remove(userId, id) {
        return this.cartService.remove(Number(userId), id);
    }
    clear(userId) {
        return this.cartService.clear(Number(userId));
    }
    findGuest(dto) {
        return this.cartService.findGuest(dto);
    }
};
__decorate([
    ApiAuth(),
    Get(),
    __param(0, CurrentUser('sub')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "findAll", null);
__decorate([
    ApiAuth(),
    Post(),
    __param(0, CurrentUser('sub')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, CartItemDto]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "add", null);
__decorate([
    ApiAuth(),
    Patch(':id'),
    __param(0, CurrentUser('sub')),
    __param(1, Param('id', ParseIntPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, UpdateCartQuantityDto]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "updateQuantity", null);
__decorate([
    ApiAuth(),
    Delete(':id'),
    __param(0, CurrentUser('sub')),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "remove", null);
__decorate([
    ApiAuth(),
    Delete(),
    __param(0, CurrentUser('sub')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "clear", null);
__decorate([
    Public(),
    Post('guest'),
    HttpCode(200),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GuestCartDto]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "findGuest", null);
CartController = __decorate([
    ApiTags('Cart'),
    Controller('cart'),
    __metadata("design:paramtypes", [CartService])
], CartController);
export { CartController };
//# sourceMappingURL=cart.controller.js.map