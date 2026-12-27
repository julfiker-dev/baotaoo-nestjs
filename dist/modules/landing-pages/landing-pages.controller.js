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
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { CurrentUser } from "../../common/decorators/current-user.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { imageUploadOptions } from "../../common/utils/file-upload.util.js";
import { CreateGuestOrderDto } from "../orders/dto/create-order.dto.js";
import { CreateLandingPageDto, UpdateLandingPageDto, UpdateLandingPageStatusDto, } from "./dto/create-landing-page.dto.js";
import { QueryLandingPageDto } from "./dto/query-landing-page.dto.js";
import { LandingPagesService } from "./landing-pages.service.js";
let LandingPagesController = class LandingPagesController {
    constructor(landingPagesService) {
        this.landingPagesService = landingPagesService;
    }
    create(dto, userId) {
        return this.landingPagesService.create(dto, Number(userId) || null);
    }
    findAllAdmin(query) {
        return this.landingPagesService.findAllAdmin(query);
    }
    findOneAdmin(id) {
        return this.landingPagesService.findOneAdmin(id);
    }
    uploadImage(image) {
        return this.landingPagesService.uploadImage(image);
    }
    update(id, dto) {
        return this.landingPagesService.update(id, dto);
    }
    updateStatus(id, dto) {
        return this.landingPagesService.updateStatus(id, dto.status);
    }
    remove(id) {
        return this.landingPagesService.remove(id);
    }
    findPublicLinks() {
        return this.landingPagesService.findPublicLinks();
    }
    findPublic(slug) {
        return this.landingPagesService.findPublic(slug);
    }
    placeOrder(slug, dto) {
        return this.landingPagesService.placeOrder(slug, dto);
    }
};
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Post(),
    __param(0, Body()),
    __param(1, CurrentUser('sub')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateLandingPageDto, String]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "create", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Get('admin'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryLandingPageDto]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "findAllAdmin", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Get('admin/:id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "findOneAdmin", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Post('images'),
    ApiConsumes('multipart/form-data'),
    ApiBody({ schema: { type: 'object', properties: { image: { type: 'string', format: 'binary' } } } }),
    UseInterceptors(FileInterceptor('image', imageUploadOptions)),
    __param(0, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "uploadImage", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateLandingPageDto]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "update", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Patch(':id/status'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateLandingPageStatusDto]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "updateStatus", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "remove", null);
__decorate([
    Public(),
    Get('public'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "findPublicLinks", null);
__decorate([
    Public(),
    Get('public/:slug'),
    __param(0, Param('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "findPublic", null);
__decorate([
    Public(),
    Post('public/:slug/orders'),
    __param(0, Param('slug')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, CreateGuestOrderDto]),
    __metadata("design:returntype", void 0)
], LandingPagesController.prototype, "placeOrder", null);
LandingPagesController = __decorate([
    ApiTags('Landing Pages'),
    Controller('landing-pages'),
    __metadata("design:paramtypes", [LandingPagesService])
], LandingPagesController);
export { LandingPagesController };
//# sourceMappingURL=landing-pages.controller.js.map