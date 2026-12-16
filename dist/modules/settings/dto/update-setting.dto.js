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
import { IsEmail, IsNumber, IsOptional, MaxLength, Min } from 'class-validator';
export class UpdateSettingDto {
}
__decorate([
    ApiProperty({ example: 60, description: 'Delivery charge inside Dhaka' }),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    __metadata("design:type", Number)
], UpdateSettingDto.prototype, "inside_dhaka", void 0);
__decorate([
    ApiProperty({ example: 120, description: 'Delivery charge outside Dhaka' }),
    IsNumber({ maxDecimalPlaces: 2 }),
    Min(0),
    __metadata("design:type", Number)
], UpdateSettingDto.prototype, "outside_dhaka", void 0);
__decorate([
    ApiPropertyOptional({
        example: 'contact@example.com',
        maxLength: 254,
        nullable: true,
    }),
    IsOptional(),
    IsEmail(),
    MaxLength(254),
    __metadata("design:type", Object)
], UpdateSettingDto.prototype, "company_email", void 0);
//# sourceMappingURL=update-setting.dto.js.map