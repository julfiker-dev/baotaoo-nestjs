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
import { HeroTone } from "../models/banner.model.js";
export class CreateBannerDto {
}
__decorate([
    ApiProperty({ example: 'The Everyday Rotation' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(100),
    __metadata("design:type", String)
], CreateBannerDto.prototype, "eyebrow", void 0);
__decorate([
    ApiProperty({ example: 'Your Next Favourite Pair.' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(150),
    __metadata("design:type", String)
], CreateBannerDto.prototype, "title", void 0);
__decorate([
    ApiProperty({ example: 'Clean low-tops, retro shapes and bold silhouettes.' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateBannerDto.prototype, "text", void 0);
__decorate([
    ApiProperty({ example: 'Shop Sneakers' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(60),
    __metadata("design:type", String)
], CreateBannerDto.prototype, "cta", void 0);
__decorate([
    ApiProperty({ example: '/#sneakers' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateBannerDto.prototype, "href", void 0);
__decorate([
    ApiPropertyOptional({ enum: HeroTone, default: HeroTone.EMERALD }),
    IsOptional(),
    IsEnum(HeroTone),
    __metadata("design:type", String)
], CreateBannerDto.prototype, "tone", void 0);
__decorate([
    ApiPropertyOptional({ example: true, default: true }),
    ParseBoolean(),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateBannerDto.prototype, "is_active", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'binary' }),
    __metadata("design:type", Object)
], CreateBannerDto.prototype, "image", void 0);
export class UpdateBannerDto extends PartialType(CreateBannerDto) {
}
//# sourceMappingURL=create-banner.dto.js.map