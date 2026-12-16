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
import { IsEmail, IsNotEmpty, IsNumberString, IsString, Length, MaxLength, MinLength, IsEnum, } from 'class-validator';
export var varify_type;
(function (varify_type) {
    varify_type["PASSWORD"] = "password";
    varify_type["EMAIL"] = "email";
    varify_type["PHONE"] = "phone";
})(varify_type || (varify_type = {}));
export class ForgotPasswordDto {
}
__decorate([
    ApiProperty({ example: 'customer@gmail.com' }),
    IsEmail(),
    __metadata("design:type", String)
], ForgotPasswordDto.prototype, "email", void 0);
export class VerifyOtpDto extends ForgotPasswordDto {
}
__decorate([
    ApiProperty({ example: '123456' }),
    IsNumberString(),
    Length(6, 6),
    __metadata("design:type", String)
], VerifyOtpDto.prototype, "otp", void 0);
__decorate([
    ApiProperty({
        enum: varify_type,
        example: varify_type.PASSWORD,
    }),
    IsEnum(varify_type),
    __metadata("design:type", String)
], VerifyOtpDto.prototype, "type", void 0);
export class ResetPasswordDto {
}
__decorate([
    ApiProperty({ description: 'resetToken returned by /auth/verify-otp' }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], ResetPasswordDto.prototype, "token", void 0);
__decorate([
    ApiProperty({ example: '12345678' }),
    IsString(),
    MinLength(6),
    MaxLength(64),
    __metadata("design:type", String)
], ResetPasswordDto.prototype, "password", void 0);
__decorate([
    ApiProperty({ example: '12345678' }),
    IsString(),
    __metadata("design:type", String)
], ResetPasswordDto.prototype, "confirm_password", void 0);
export class ChangePasswordDto {
}
__decorate([
    ApiProperty({ example: '12345678' }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "current_password", void 0);
__decorate([
    ApiProperty({ example: '12345678' }),
    IsString(),
    MinLength(6),
    MaxLength(64),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "new_password", void 0);
__decorate([
    ApiProperty({ example: 'NewSecret@123' }),
    IsString(),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "confirm_password", void 0);
//# sourceMappingURL=password.dto.js.map