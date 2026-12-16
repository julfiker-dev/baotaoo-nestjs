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
import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { CurrentUser } from "../../common/decorators/current-user.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { GuestWishlistDto } from "./dto/guest-wishlist.dto.js";
import { ToggleWishlistDto } from "./dto/toggle-wishlist.dto.js";
import { WishlistService } from "./wishlist.service.js";
let WishlistController = class WishlistController {
    constructor(wishlistService) {
        this.wishlistService = wishlistService;
    }
    findAll(userId) {
        return this.wishlistService.findAll(Number(userId));
    }
    toggle(userId, dto) {
        return this.wishlistService.toggle(Number(userId), dto);
    }
    findGuest(dto) {
        return this.wishlistService.findGuest(dto);
    }
};
__decorate([
    ApiAuth(),
    Get(),
    __param(0, CurrentUser('sub')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WishlistController.prototype, "findAll", null);
__decorate([
    ApiAuth(),
    Post('toggle'),
    __param(0, CurrentUser('sub')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, ToggleWishlistDto]),
    __metadata("design:returntype", void 0)
], WishlistController.prototype, "toggle", null);
__decorate([
    Public(),
    Post('guest'),
    HttpCode(200),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GuestWishlistDto]),
    __metadata("design:returntype", void 0)
], WishlistController.prototype, "findGuest", null);
WishlistController = __decorate([
    ApiTags('Wishlist'),
    Controller('wishlist'),
    __metadata("design:paramtypes", [WishlistService])
], WishlistController);
export { WishlistController };
//# sourceMappingURL=wishlist.controller.js.map