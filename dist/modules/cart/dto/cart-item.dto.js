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
import { ArrayMaxSize, IsArray, IsInt, IsOptional, Min, ValidateNested, } from 'class-validator';
export class CartItemDto {
}
__decorate([
    ApiProperty({ example: 2 }),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CartItemDto.prototype, "product_id", void 0);
__decorate([
    ApiPropertyOptional({ example: [5, 8], description: 'Chosen variation value ids (one per variation)' }),
    IsOptional(),
    IsArray(),
    ArrayMaxSize(20),
    IsInt({ each: true }),
    __metadata("design:type", Array)
], CartItemDto.prototype, "value_ids", void 0);
__decorate([
    ApiProperty({ example: 2 }),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CartItemDto.prototype, "quantity", void 0);
export class UpdateCartQuantityDto {
}
__decorate([
    ApiProperty({ example: 3 }),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], UpdateCartQuantityDto.prototype, "quantity", void 0);
export class GuestCartDto {
}
__decorate([
    ApiProperty({ type: [CartItemDto], description: 'Items saved in the browser (max 100)' }),
    IsArray(),
    ArrayMaxSize(100),
    ValidateNested({ each: true }),
    Type(() => CartItemDto),
    __metadata("design:type", Array)
], GuestCartDto.prototype, "items", void 0);
//# sourceMappingURL=cart-item.dto.js.map