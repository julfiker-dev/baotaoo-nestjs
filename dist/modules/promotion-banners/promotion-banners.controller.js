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
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { imageUploadOptions } from "../../common/utils/file-upload.util.js";
import { CreatePromotionBannerDto, UpdatePromotionBannerDto, } from "./dto/create-promotion-banner.dto.js";
import { PromotionBannersService } from "./promotion-banners.service.js";
let PromotionBannersController = class PromotionBannersController {
    constructor(bannersService) {
        this.bannersService = bannersService;
    }
    create(dto, image) {
        return this.bannersService.create(dto, image);
    }
    findAllAdmin() {
        return this.bannersService.findAllAdmin();
    }
    findAll() {
        return this.bannersService.findAllPublic();
    }
    update(id, dto, image) {
        return this.bannersService.update(id, dto, image);
    }
    remove(id) {
        return this.bannersService.remove(id);
    }
};
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Post(),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: CreatePromotionBannerDto }),
    UseInterceptors(FileInterceptor('image', imageUploadOptions)),
    __param(0, Body()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreatePromotionBannerDto, Object]),
    __metadata("design:returntype", void 0)
], PromotionBannersController.prototype, "create", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Get('admin'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PromotionBannersController.prototype, "findAllAdmin", null);
__decorate([
    Public(),
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PromotionBannersController.prototype, "findAll", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Patch(':id'),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: UpdatePromotionBannerDto }),
    UseInterceptors(FileInterceptor('image', imageUploadOptions)),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdatePromotionBannerDto, Object]),
    __metadata("design:returntype", void 0)
], PromotionBannersController.prototype, "update", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PromotionBannersController.prototype, "remove", null);
PromotionBannersController = __decorate([
    ApiTags('Promotion Banners'),
    Controller('promotion-banners'),
    __metadata("design:paramtypes", [PromotionBannersService])
], PromotionBannersController);
export { PromotionBannersController };
//# sourceMappingURL=promotion-banners.controller.js.map