var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Max, Min } from 'class-validator';
export class AddFlashSaleProductDto {
}
__decorate([
    ApiProperty({ example: 1 }),
    IsNumber(),
    Min(1),
    __metadata("design:type", Number)
], AddFlashSaleProductDto.prototype, "product_id", void 0);
__decorate([
    ApiProperty({ example: 15, description: 'Offer / discount in % (1-99)' }),
    IsNumber(),
    Min(1),
    Max(99),
    __metadata("design:type", Number)
], AddFlashSaleProductDto.prototype, "offer", void 0);
//# sourceMappingURL=add-flash-sale-product.dto.js.map