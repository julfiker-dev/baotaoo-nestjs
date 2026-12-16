var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength, } from 'class-validator';
import { ParseBoolean } from "../../../common/utils/form-data.util.js";
import { BannerTone } from "../models/promotion-banner.model.js";
export class CreatePromotionBannerDto {
}
__decorate([
    ApiPropertyOptional({ example: 'The Sneaker Edit' }),
    IsOptional(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], CreatePromotionBannerDto.prototype, "eyebrow", void 0);
__decorate([
    ApiProperty({ example: 'Start With\nthe Shoes.' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(150),
    __metadata("design:type", String)
], CreatePromotionBannerDto.prototype, "title", void 0);
__decorate([
    ApiPropertyOptional({ example: 'One standout pair. Plenty of ways to wear it.' }),
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], CreatePromotionBannerDto.prototype, "text", void 0);
__decorate([
    ApiProperty({ example: 'Explore Sneakers' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(60),
    __metadata("design:type", String)
], CreatePromotionBannerDto.prototype, "cta", void 0);
__decorate([
    ApiProperty({ example: '/#sneakers' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(255),
    __metadata("design:type", String)
], CreatePromotionBannerDto.prototype, "href", void 0);
__decorate([
    ApiPropertyOptional({ enum: BannerTone, default: BannerTone.DARK }),
    IsOptional(),
    IsEnum(BannerTone),
    __metadata("design:type", String)
], CreatePromotionBannerDto.prototype, "tone", void 0);
__decorate([
    ApiPropertyOptional({ example: true, default: true }),
    ParseBoolean(),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreatePromotionBannerDto.prototype, "is_active", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'binary' }),
    __metadata("design:type", Object)
], CreatePromotionBannerDto.prototype, "image", void 0);
export class UpdatePromotionBannerDto extends PartialType(CreatePromotionBannerDto) {
}
//# sourceMappingURL=create-promotion-banner.dto.js.map