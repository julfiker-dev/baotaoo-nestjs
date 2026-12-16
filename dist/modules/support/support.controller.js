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
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query, } from '@nestjs/common';
import { ApiNotFoundResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { CreateSupportDto } from "./dto/create-support.dto.js";
import { QuerySupportDto } from "./dto/query-support.dto.js";
import { ReplySupportDto } from "./dto/reply-support.dto.js";
import { SupportService } from "./support.service.js";
let SupportController = class SupportController {
    constructor(supportService) {
        this.supportService = supportService;
    }
    create(dto) {
        return this.supportService.create(dto);
    }
    findAll(query) {
        return this.supportService.findAll(query);
    }
    findOne(id) {
        return this.supportService.findOne(id);
    }
    reply(id, dto) {
        return this.supportService.reply(id, dto);
    }
};
__decorate([
    Public(),
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateSupportDto]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "create", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QuerySupportDto]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "findAll", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Get(':id'),
    ApiParam({ name: 'id', example: '1' }),
    ApiNotFoundResponse({ description: 'Support note not found' }),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "findOne", null);
__decorate([
    ApiAuth(Role.ADMIN, Role.SUPER_ADMIN),
    Patch(':id/reply'),
    ApiParam({ name: 'id', example: '1' }),
    ApiNotFoundResponse({ description: 'Support note not found' }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ReplySupportDto]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "reply", null);
SupportController = __decorate([
    ApiTags('Support'),
    Controller('support'),
    __metadata("design:paramtypes", [SupportService])
], SupportController);
export { SupportController };
//# sourceMappingURL=support.controller.js.map