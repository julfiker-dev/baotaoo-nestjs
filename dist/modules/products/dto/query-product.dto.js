var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto.js";
import { SectionStatus } from "../product.constants.js";
import { QueryBrandDto } from "../../brands/dto/query-brand.dto.js";
export class QueryProductDto extends PaginationQueryDto {
}
__decorate([
    ApiPropertyOptional({ description: 'Search by product name' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], QueryProductDto.prototype, "search", void 0);
__decorate([
    ApiPropertyOptional({ example: 1, description: 'Category id (includes its subcategories)' }),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], QueryProductDto.prototype, "category", void 0);
__decorate([
    ApiPropertyOptional({ example: 5, description: 'Brand id' }),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], QueryProductDto.prototype, "brand", void 0);
__decorate([
    ApiPropertyOptional({ example: 100, description: 'On the shown price (offer_price, else selling_price)' }),
    IsOptional(),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], QueryProductDto.prototype, "min_price", void 0);
__decorate([
    ApiPropertyOptional({ example: 1000, description: 'On the shown price (offer_price, else selling_price)' }),
    IsOptional(),
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], QueryProductDto.prototype, "max_price", void 0);
__decorate([
    ApiPropertyOptional({ enum: SectionStatus, description: 'Filter by homepage section' }),
    IsOptional(),
    IsEnum(SectionStatus),
    __metadata("design:type", String)
], QueryProductDto.prototype, "section_status", void 0);
export class QueryProductAdminDto extends QueryBrandDto {
}
__decorate([
    ApiPropertyOptional({
        enum: SectionStatus,
        description: 'Filter by homepage section',
    }),
    IsOptional(),
    IsEnum(SectionStatus),
    __metadata("design:type", String)
], QueryProductAdminDto.prototype, "section_status", void 0);
//# sourceMappingURL=query-product.dto.js.map