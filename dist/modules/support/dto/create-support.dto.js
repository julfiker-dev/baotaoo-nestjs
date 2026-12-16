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
import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, Min, ValidateIf, } from 'class-validator';
export class CreateSupportDto {
}
__decorate([
    ApiPropertyOptional({ example: 1, description: 'Logged in user id' }),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], CreateSupportDto.prototype, "user_id", void 0);
__decorate([
    ApiPropertyOptional({ example: 'Rahim Uddin', description: 'Required for guest' }),
    ValidateIf((dto) => !dto.user_id),
    IsString(),
    IsNotEmpty(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateSupportDto.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ example: 'customer@gmail.com', description: 'Required for guest' }),
    ValidateIf((dto) => !dto.user_id),
    IsEmail(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateSupportDto.prototype, "email", void 0);
__decorate([
    ApiPropertyOptional({ example: '01712345678', description: 'Required for guest' }),
    ValidateIf((dto) => !dto.user_id),
    Matches(/^01[3-9]\d{8}$/, { message: 'Enter a valid 11 digit number' }),
    __metadata("design:type", String)
], CreateSupportDto.prototype, "phone", void 0);
__decorate([
    ApiProperty({ example: 'Order issue' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(100),
    __metadata("design:type", String)
], CreateSupportDto.prototype, "title", void 0);
__decorate([
    ApiProperty({ example: 'My order #12 has not arrived yet.' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(5000),
    __metadata("design:type", String)
], CreateSupportDto.prototype, "note", void 0);
//# sourceMappingURL=create-support.dto.js.map