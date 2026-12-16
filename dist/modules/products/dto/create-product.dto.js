var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsBoolean, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, MaxLength, Min, ValidateNested, } from 'class-validator';
import { ParseNullableNumber, ParseBoolean, ParseJson, } from "../../../common/utils/form-data.util.js";
import { StockStatus } from "../product.constants.js";
import { VariationDto } from "./product-variation.dto.js";
export class CreateProductDto {
}
__decorate([
    ApiProperty({ example: 'LG gram Laptop - 13.3 inch Full HD Display' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateProductDto.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        example: 'Ultra-light 13.3 inch laptop with all-day battery.',
    }),
    IsOptional(),
    IsString(),
    MaxLength(1000),
    __metadata("design:type", String)
], CreateProductDto.prototype, "short_description", void 0);
__decorate([
    ApiPropertyOptional({ example: '<p>Rich text HTML</p>' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "description", void 0);
__decorate([
    ApiProperty({
        type: 'string',
        example: '[1,3,4]',
        description: 'Category ids — one product can be in many categories',
    }),
    ParseJson(),
    IsArray(),
    ArrayMinSize(1),
    IsInt({ each: true }),
    __metadata("design:type", Array)
], CreateProductDto.prototype, "category_ids", void 0);
__decorate([
    ApiPropertyOptional({
        type: 'string',
        example: '[2,5]',
        description: 'Related product ids (JSON array or comma separated)',
    }),
    ParseJson(),
    IsOptional(),
    IsArray(),
    IsInt({ each: true }),
    __metadata("design:type", Array)
], CreateProductDto.prototype, "related_product_ids", void 0);
__decorate([
    ApiPropertyOptional({ example: 5, description: 'Empty = no brand' }),
    ParseNullableNumber(),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "brand_id", void 0);
__decorate([
    ApiProperty({ example: 85000 }),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    Max(9_999_999_999),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "purchase_price", void 0);
__decorate([
    ApiProperty({ example: 99000 }),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    Max(9_999_999_999),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "selling_price", void 0);
__decorate([
    ApiPropertyOptional({
        example: 10,
        description: 'Discount in % (0-100); empty = no offer. offer_price is calculated from it',
    }),
    ParseNullableNumber(),
    IsOptional(),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    Max(100),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "offer", void 0);
__decorate([
    ApiPropertyOptional({ example: 24, default: 0 }),
    IsOptional(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "stock", void 0);
__decorate([
    ApiPropertyOptional({ enum: StockStatus, default: StockStatus.IN_STOCK }),
    IsOptional(),
    IsEnum(StockStatus),
    __metadata("design:type", String)
], CreateProductDto.prototype, "stock_status", void 0);
__decorate([
    ApiPropertyOptional({
        example: true,
        default: true,
        description: 'Status: active / inactive',
    }),
    ParseBoolean(),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateProductDto.prototype, "is_active", void 0);
__decorate([
    ApiPropertyOptional({
        type: 'string',
        description: 'JSON array, e.g. [{"name":"Size","type":"text","values":[{"label":"L","variants":{"selling_price":40,"offer":10,"stock":5}}]}]',
    }),
    ParseJson(VariationDto),
    IsOptional(),
    IsArray(),
    ValidateNested({ each: true }),
    __metadata("design:type", Array)
], CreateProductDto.prototype, "variations", void 0);
__decorate([
    ApiPropertyOptional({
        type: 'array',
        items: { type: 'string', format: 'binary' },
    }),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "images", void 0);
//# sourceMappingURL=create-product.dto.js.map