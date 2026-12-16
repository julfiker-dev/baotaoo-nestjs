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
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsBoolean, IsEnum, IsHexColor, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, MaxLength, Min, ValidateNested, } from 'class-validator';
import { StockStatus, VariationType } from "../product.constants.js";
export class VariantDto {
}
__decorate([
    ApiPropertyOptional({
        example: true,
        default: false,
        description: '"Default Price" toggle: prices are taken from the product',
    }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], VariantDto.prototype, "default_price", void 0);
__decorate([
    ApiPropertyOptional({ example: 25, description: 'Empty = no price' }),
    IsOptional(),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    Max(9_999_999_999),
    __metadata("design:type", Object)
], VariantDto.prototype, "purchase_price", void 0);
__decorate([
    ApiPropertyOptional({ example: 40, description: 'Empty = no price' }),
    IsOptional(),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    Max(9_999_999_999),
    __metadata("design:type", Object)
], VariantDto.prototype, "selling_price", void 0);
__decorate([
    ApiPropertyOptional({
        example: 10,
        description: 'Discount in % (0-100); offer_price is calculated from it',
    }),
    IsOptional(),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    Max(100),
    __metadata("design:type", Object)
], VariantDto.prototype, "offer", void 0);
__decorate([
    ApiPropertyOptional({ example: 10, default: 0 }),
    IsOptional(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], VariantDto.prototype, "stock", void 0);
__decorate([
    ApiPropertyOptional({ enum: StockStatus, default: StockStatus.IN_STOCK }),
    IsOptional(),
    IsEnum(StockStatus),
    __metadata("design:type", String)
], VariantDto.prototype, "stock_status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Update only: URL of the image already stored on this variant, to keep it. ' +
            'New images are uploaded as file field `variant_image_{variationIndex}_{valueIndex}`.',
    }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], VariantDto.prototype, "image", void 0);
export class VariationValueDto {
}
__decorate([
    ApiProperty({ example: 'Grey' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(100),
    __metadata("design:type", String)
], VariationValueDto.prototype, "label", void 0);
__decorate([
    ApiPropertyOptional({
        example: '#9ca3af',
        description: 'Required when type is "color"',
    }),
    IsOptional(),
    IsHexColor(),
    __metadata("design:type", String)
], VariationValueDto.prototype, "color", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'URL of an image already stored (kept on update, or copied from a variation template). ' +
            'New images are uploaded as file field `value_image_{variationIndex}_{valueIndex}`.',
    }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], VariationValueDto.prototype, "image", void 0);
__decorate([
    ApiPropertyOptional({
        type: () => VariantDto,
        description: 'Price + stock of this value',
    }),
    IsOptional(),
    ValidateNested(),
    Type(() => VariantDto),
    __metadata("design:type", VariantDto)
], VariationValueDto.prototype, "variants", void 0);
export class VariationDto {
}
__decorate([
    ApiProperty({ example: 'Color' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(50),
    __metadata("design:type", String)
], VariationDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ enum: VariationType, example: VariationType.COLOR }),
    IsEnum(VariationType),
    __metadata("design:type", String)
], VariationDto.prototype, "type", void 0);
__decorate([
    ApiPropertyOptional({
        example: true,
        default: false,
        description: 'true → customer must pick a value of this variation before add to cart / buy now',
    }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], VariationDto.prototype, "is_required", void 0);
__decorate([
    ApiProperty({ type: [VariationValueDto] }),
    IsArray(),
    ArrayMinSize(1),
    ValidateNested({ each: true }),
    Type(() => VariationValueDto),
    __metadata("design:type", Array)
], VariationDto.prototype, "values", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Update only: URL of the size chart already stored, to keep it. ' +
            'New charts are uploaded as file field `size_chart_{variationIndex}`.',
    }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], VariationDto.prototype, "size_chart", void 0);
//# sourceMappingURL=product-variation.dto.js.map