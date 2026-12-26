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
import { ArrayMaxSize, IsArray, IsEnum, IsInt, IsNotEmpty, IsObject, IsOptional, IsString, Matches, MaxLength, Min, } from 'class-validator';
import { Transform } from 'class-transformer';
import { LandingPageStatus, SLUG_PATTERN } from "../landing-page.constants.js";
const RawJson = () => Transform(({ obj, key }) => obj[key]);
export class CreateLandingPageDto {
}
__decorate([
    ApiProperty({ example: 'Urban Runner night drop' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(150),
    __metadata("design:type", String)
], CreateLandingPageDto.prototype, "title", void 0);
__decorate([
    ApiProperty({ example: 'urban-runner', description: 'baotaoo.com/<slug>' }),
    IsString(),
    MaxLength(160),
    Matches(SLUG_PATTERN, { message: 'Use lowercase letters, numbers and single dashes, e.g. eid-offer' }),
    __metadata("design:type", String)
], CreateLandingPageDto.prototype, "slug", void 0);
__decorate([
    ApiPropertyOptional({ enum: LandingPageStatus, default: LandingPageStatus.UNPUBLISHED }),
    IsOptional(),
    IsEnum(LandingPageStatus),
    __metadata("design:type", String)
], CreateLandingPageDto.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({ example: 'night' }),
    IsOptional(),
    IsString(),
    MaxLength(40),
    __metadata("design:type", String)
], CreateLandingPageDto.prototype, "template", void 0);
__decorate([
    ApiPropertyOptional({ example: 12, nullable: true, description: 'null = sample product' }),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Object)
], CreateLandingPageDto.prototype, "product_id", void 0);
__decorate([
    ApiProperty({ example: { primary: '#F97316', bg: '#0E0E12', font: 'poppins', radius: 20 } }),
    IsObject(),
    RawJson(),
    __metadata("design:type", Object)
], CreateLandingPageDto.prototype, "theme", void 0);
__decorate([
    ApiProperty({ example: { name: 'Urban Runner', price: 3450, images: [] } }),
    IsObject(),
    RawJson(),
    __metadata("design:type", Object)
], CreateLandingPageDto.prototype, "product_data", void 0);
__decorate([
    ApiProperty({ example: [{ id: 'a1b2', type: 'hero', props: {}, style: {} }] }),
    IsArray(),
    ArrayMaxSize(100),
    IsObject({ each: true }),
    RawJson(),
    __metadata("design:type", Array)
], CreateLandingPageDto.prototype, "blocks", void 0);
export class UpdateLandingPageDto extends PartialType(CreateLandingPageDto) {
}
export class UpdateLandingPageStatusDto {
}
__decorate([
    ApiProperty({ enum: LandingPageStatus }),
    IsEnum(LandingPageStatus),
    __metadata("design:type", String)
], UpdateLandingPageStatusDto.prototype, "status", void 0);
//# sourceMappingURL=create-landing-page.dto.js.map