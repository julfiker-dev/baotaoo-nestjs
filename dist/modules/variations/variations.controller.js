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
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UploadedFiles, UseInterceptors, } from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags, } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { multiImageUploadOptions } from "../../common/utils/file-upload.util.js";
import { CreateVariationDto } from "./dto/create-variation.dto.js";
import { QueryVariationDto } from "./dto/query-variation.dto.js";
import { VariationsService } from "./variations.service.js";
let VariationsController = class VariationsController {
    constructor(variationsService) {
        this.variationsService = variationsService;
    }
    create(dto, files) {
        return this.variationsService.create(dto, files);
    }
    findAll(query) {
        return this.variationsService.findAll(query);
    }
    findOne(id) {
        return this.variationsService.findOne(id);
    }
    update(id, dto, files) {
        return this.variationsService.update(id, dto, files);
    }
    remove(id) {
        return this.variationsService.remove(id);
    }
};
__decorate([
    Post(),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: CreateVariationDto }),
    UseInterceptors(AnyFilesInterceptor(multiImageUploadOptions)),
    __param(0, Body()),
    __param(1, UploadedFiles()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateVariationDto, Array]),
    __metadata("design:returntype", void 0)
], VariationsController.prototype, "create", null);
__decorate([
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryVariationDto]),
    __metadata("design:returntype", void 0)
], VariationsController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], VariationsController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: CreateVariationDto }),
    UseInterceptors(AnyFilesInterceptor(multiImageUploadOptions)),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __param(2, UploadedFiles()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CreateVariationDto, Array]),
    __metadata("design:returntype", void 0)
], VariationsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], VariationsController.prototype, "remove", null);
VariationsController = __decorate([
    ApiTags('Variations'),
    ApiAuth(Role.ADMIN),
    Controller('variations'),
    __metadata("design:paramtypes", [VariationsService])
], VariationsController);
export { VariationsController };
//# sourceMappingURL=variations.controller.js.map