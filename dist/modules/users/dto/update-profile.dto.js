var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, Matches, MaxLength, } from 'class-validator';
export class UpdateProfileDto {
}
__decorate([
    ApiPropertyOptional({ example: 'Julfiker Islam' }),
    IsOptional(),
    IsString(),
    IsNotEmpty(),
    MaxLength(100),
    __metadata("design:type", String)
], UpdateProfileDto.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ example: '01741703755' }),
    IsOptional(),
    Matches(/^\+?[0-9]{7,15}$/, {
        message: 'phone must be a valid phone number',
    }),
    __metadata("design:type", String)
], UpdateProfileDto.prototype, "phone", void 0);
__decorate([
    ApiPropertyOptional({ example: 'khansama' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], UpdateProfileDto.prototype, "address", void 0);
__decorate([
    ApiPropertyOptional({ type: 'string', format: 'binary' }),
    __metadata("design:type", Object)
], UpdateProfileDto.prototype, "avatar", void 0);
//# sourceMappingURL=update-profile.dto.js.map