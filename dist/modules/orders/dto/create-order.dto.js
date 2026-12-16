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
import { ArrayMaxSize, ArrayMinSize, IsArray, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, ValidateNested, } from 'class-validator';
import { CartItemDto } from "../../cart/dto/cart-item.dto.js";
import { PaymentMethod } from "../order.constants.js";
export class CreateOrderDto {
}
__decorate([
    ApiProperty({ example: 'Rahim Uddin' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ example: '01712345678' }),
    Matches(/^01[3-9]\d{8}$/, { message: 'Enter a valid 11 digit number' }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "phone", void 0);
__decorate([
    ApiProperty({ example: 'rahim@example.com' }),
    IsEmail(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "email", void 0);
__decorate([
    ApiProperty({ example: 'House 12, Road 5, Block C' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(500),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "address", void 0);
__decorate([
    ApiProperty({ example: 'Dhaka' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(50),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "division", void 0);
__decorate([
    ApiProperty({ example: 'Dhaka' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(100),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "district", void 0);
__decorate([
    ApiProperty({ example: 'Mirpur' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(100),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "thana", void 0);
__decorate([
    ApiPropertyOptional({ example: 'Call before delivery' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "note", void 0);
__decorate([
    ApiPropertyOptional({ enum: PaymentMethod, default: PaymentMethod.COD }),
    IsOptional(),
    IsEnum(PaymentMethod),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "payment_method", void 0);
export class CreateGuestOrderDto extends CreateOrderDto {
}
__decorate([
    ApiProperty({ type: [CartItemDto] }),
    IsArray(),
    ArrayMinSize(1, { message: 'Cart is empty' }),
    ArrayMaxSize(100),
    ValidateNested({ each: true }),
    Type(() => CartItemDto),
    __metadata("design:type", Array)
], CreateGuestOrderDto.prototype, "items", void 0);
//# sourceMappingURL=create-order.dto.js.map