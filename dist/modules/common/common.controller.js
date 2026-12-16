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
import { Controller, Get, Param, ParseEnumPipe, Query } from '@nestjs/common';
import { ApiParam, ApiTags } from '@nestjs/swagger';
import { Public } from "../../common/decorators/public.decorator.js";
import { CommonService, OptionType } from "./common.service.js";
let CommonController = class CommonController {
    constructor(commonService) {
        this.commonService = commonService;
    }
    relatedProductSearch(search) {
        return this.commonService.relatedProductSearch(search);
    }
    findOptions(type) {
        return this.commonService.findOptions(type);
    }
};
__decorate([
    Public(),
    Get('products/search'),
    __param(0, Query('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "relatedProductSearch", null);
__decorate([
    Public(),
    Get(':type'),
    ApiParam({ name: 'type', enum: OptionType }),
    __param(0, Param('type', new ParseEnumPipe(OptionType))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "findOptions", null);
CommonController = __decorate([
    ApiTags('Common'),
    Controller('common'),
    __metadata("design:paramtypes", [CommonService])
], CommonController);
export { CommonController };
//# sourceMappingURL=common.controller.js.map