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
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query, UploadedFiles, UseInterceptors, } from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { CurrentUser } from "../../common/decorators/current-user.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { multiImageUploadOptions } from "../../common/utils/file-upload.util.js";
import { CreateProductDto } from "./dto/create-product.dto.js";
import { QueryProductAdminDto, QueryProductDto } from "./dto/query-product.dto.js";
import { UpdateProductDto } from "./dto/update-product.dto.js";
import { UpdateSectionStatusDto } from "./dto/update-section-status.dto.js";
import { ProductsService } from "./products.service.js";
let ProductsController = class ProductsController {
    constructor(productsService) {
        this.productsService = productsService;
    }
    create(dto, userId, files) {
        return this.productsService.create(dto, userId, files);
    }
    findAllAdmin(query) {
        return this.productsService.findAllAdmin(query);
    }
    findOneAdmin(idOrSlug) {
        return this.productsService.findOneAdmin(idOrSlug);
    }
    update(id, dto, files) {
        return this.productsService.update(id, dto, files);
    }
    updateSectionStatus(id, dto) {
        return this.productsService.updateSectionStatus(id, dto);
    }
    remove(id) {
        return this.productsService.remove(id);
    }
    findAll(query) {
        return this.productsService.findAllPublic(query);
    }
    findOne(idOrSlug) {
        return this.productsService.findOnePublic(idOrSlug);
    }
};
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Post(),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: CreateProductDto }),
    UseInterceptors(AnyFilesInterceptor(multiImageUploadOptions)),
    __param(0, Body()),
    __param(1, CurrentUser('sub')),
    __param(2, UploadedFiles()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateProductDto, String, Array]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "create", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Get('admin'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryProductAdminDto]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findAllAdmin", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Get('admin/:idOrSlug'),
    __param(0, Param('idOrSlug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findOneAdmin", null);
__decorate([
    ApiAuth(Role.ADMIN),
    Patch(':id'),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: UpdateProductDto }),
    UseInterceptors(AnyFilesInterceptor(multiImageUploadOptions)),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFiles()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateProductDto, Array]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "update", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Put(':id/section-status'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateSectionStatusDto]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "updateSectionStatus", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "remove", null);
__decorate([
    Public(),
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryProductDto]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findAll", null);
__decorate([
    Public(),
    Get(':idOrSlug'),
    __param(0, Param('idOrSlug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findOne", null);
ProductsController = __decorate([
    ApiTags('Products'),
    Controller('products'),
    __metadata("design:paramtypes", [ProductsService])
], ProductsController);
export { ProductsController };
//# sourceMappingURL=products.controller.js.map