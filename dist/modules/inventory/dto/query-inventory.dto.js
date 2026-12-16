var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional, IntersectionType } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto.js";
import { LOW_STOCK_THRESHOLD } from "../../products/product.constants.js";
import { StockLevel } from "../inventory.constants.js";
export class InventoryFilterDto {
    constructor() {
        this.low_limit = LOW_STOCK_THRESHOLD;
    }
}
__decorate([
    ApiPropertyOptional({ description: 'Product id ("25" or "#25") or product name', example: '25' }),
    IsOptional(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], InventoryFilterDto.prototype, "search", void 0);
__decorate([
    ApiPropertyOptional({
        default: LOW_STOCK_THRESHOLD,
        description: 'Stock under this number is "low stock"',
    }),
    IsOptional(),
    IsInt(),
    Min(1),
    Max(1_000_000),
    __metadata("design:type", Number)
], InventoryFilterDto.prototype, "low_limit", void 0);
export class QueryInventoryDto extends IntersectionType(PaginationQueryDto, InventoryFilterDto) {
    constructor() {
        super(...arguments);
        this.level = StockLevel.ALL;
    }
}
__decorate([
    ApiPropertyOptional({ enum: StockLevel, default: StockLevel.ALL }),
    IsOptional(),
    IsEnum(StockLevel),
    __metadata("design:type", String)
], QueryInventoryDto.prototype, "level", void 0);
//# sourceMappingURL=query-inventory.dto.js.map