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
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationQueryDto } from "../../../common/dto/pagination-query.dto.js";
import { OrderStatus, OrderType } from "../order.constants.js";
export class QueryOrderDto extends PaginationQueryDto {
}
__decorate([
    ApiPropertyOptional({ description: 'Order no, name, phone or email' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], QueryOrderDto.prototype, "search", void 0);
__decorate([
    ApiPropertyOptional({ enum: OrderStatus }),
    IsOptional(),
    IsEnum(OrderStatus),
    __metadata("design:type", String)
], QueryOrderDto.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({ enum: OrderType }),
    IsOptional(),
    IsEnum(OrderType),
    __metadata("design:type", String)
], QueryOrderDto.prototype, "type", void 0);
export class UpdateOrderStatusDto {
}
__decorate([
    ApiProperty({ enum: OrderStatus }),
    IsEnum(OrderStatus),
    __metadata("design:type", String)
], UpdateOrderStatusDto.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Required when status is cancelled' }),
    IsOptional(),
    IsString(),
    MaxLength(1000),
    __metadata("design:type", String)
], UpdateOrderStatusDto.prototype, "cancel_reason", void 0);
//# sourceMappingURL=query-order.dto.js.map