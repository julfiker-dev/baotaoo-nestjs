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
import { ApiBody, ApiConsumes, ApiNotFoundResponse, ApiParam, ApiTags, } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { imageUploadOptions } from "../../common/utils/file-upload.util.js";
import { BrandsService } from "./brands.service.js";
import { CreateBrandDto } from "./dto/create-brand.dto.js";
import { QueryBrandDto } from "./dto/query-brand.dto.js";
let BrandsController = class BrandsController {
    constructor(brandsService) {
        this.brandsService = brandsService;
    }
    create(dto, logo) {
        return this.brandsService.create(dto, logo);
    }
    findAll(query) {
        return this.brandsService.findAll(query);
    }
    findOne(id) {
        return this.brandsService.findOne(id);
    }
    update(id, dto, logo) {
        return this.brandsService.update(id, dto, logo);
    }
    remove(id) {
        return this.brandsService.remove(id);
    }
};
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Post(),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: CreateBrandDto }),
    UseInterceptors(FileInterceptor('logo', imageUploadOptions)),
    __param(0, Body()),
    __param(1, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateBrandDto, Object]),
    __metadata("design:returntype", void 0)
], BrandsController.prototype, "create", null);
__decorate([
    Public(),
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryBrandDto]),
    __metadata("design:returntype", void 0)
], BrandsController.prototype, "findAll", null);
__decorate([
    Public(),
    Get(':id'),
    ApiParam({ name: 'id', example: '1' }),
    ApiNotFoundResponse({ description: 'Brand not found' }),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BrandsController.prototype, "findOne", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Patch(':id'),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: CreateBrandDto }),
    UseInterceptors(FileInterceptor('logo', imageUploadOptions)),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CreateBrandDto, Object]),
    __metadata("design:returntype", void 0)
], BrandsController.prototype, "update", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BrandsController.prototype, "remove", null);
BrandsController = __decorate([
    ApiTags('Brands'),
    Controller('brands'),
    __metadata("design:paramtypes", [BrandsService])
], BrandsController);
export { BrandsController };
//# sourceMappingURL=brands.controller.js.map