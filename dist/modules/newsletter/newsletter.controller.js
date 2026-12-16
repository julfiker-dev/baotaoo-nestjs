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
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, } from '@nestjs/common';
import { ApiNotFoundResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { CreateAllNewsletterDto, CreateNewsletterDto, } from "./dto/create-newsletter.dto.js";
import { QueryNewsletterDto } from "./dto/query-newsletter.dto.js";
import { NewsletterService } from "./newsletter.service.js";
let NewsletterController = class NewsletterController {
    constructor(newsletterService) {
        this.newsletterService = newsletterService;
    }
    create(dto) {
        return this.newsletterService.create(dto);
    }
    createAll(dto) {
        return this.newsletterService.createAll(dto);
    }
    findAll(query) {
        return this.newsletterService.findAll(query);
    }
    findAllCsv() {
        return this.newsletterService.findAllCsv();
    }
    findOne(id) {
        return this.newsletterService.findOne(id);
    }
    update(id, dto) {
        return this.newsletterService.update(id, dto);
    }
    remove(id) {
        return this.newsletterService.remove(id);
    }
};
__decorate([
    Public(),
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateNewsletterDto]),
    __metadata("design:returntype", void 0)
], NewsletterController.prototype, "create", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Post('create-all'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateAllNewsletterDto]),
    __metadata("design:returntype", void 0)
], NewsletterController.prototype, "createAll", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryNewsletterDto]),
    __metadata("design:returntype", void 0)
], NewsletterController.prototype, "findAll", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Get('all/csv'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NewsletterController.prototype, "findAllCsv", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Get(':id'),
    ApiParam({ name: 'id', example: '1' }),
    ApiNotFoundResponse({ description: 'Newsletter not found' }),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NewsletterController.prototype, "findOne", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CreateNewsletterDto]),
    __metadata("design:returntype", void 0)
], NewsletterController.prototype, "update", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], NewsletterController.prototype, "remove", null);
NewsletterController = __decorate([
    ApiTags('Newsletter'),
    Controller('newsletter'),
    __metadata("design:paramtypes", [NewsletterService])
], NewsletterController);
export { NewsletterController };
//# sourceMappingURL=newsletter.controller.js.map