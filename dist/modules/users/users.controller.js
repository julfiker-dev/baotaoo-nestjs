var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseEnumPipe, ParseIntPipe, Patch, Post, Query, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiParam, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Role } from "../../common/constants/role.enum.js";
import { ApiAuth } from "../../common/decorators/api-auth.decorator.js";
import { CurrentUser } from "../../common/decorators/current-user.decorator.js";
import { Public } from "../../common/decorators/public.decorator.js";
import { imageUploadOptions } from "../../common/utils/file-upload.util.js";
import { LoginDto } from "./dto/login.dto.js";
import { RefreshTokenDto } from "./dto/refresh-token.dto.js";
import { ChangePasswordDto, ForgotPasswordDto, ResetPasswordDto, VerifyOtpDto, } from "./dto/password.dto.js";
import { CreateAdminDto, RegisterDto } from "./dto/register.dto.js";
import { UpdateProfileDto } from "./dto/update-profile.dto.js";
import { BlockUserDto } from "./dto/block-user.dto.js";
import { QueryAdminDto } from "./dto/query-admin.dto.js";
import { QueryUserOrdersDto } from "./dto/query-user-orders.dto.js";
import { UsersService } from "./users.service.js";
const strict_throttle = { default: { limit: 5, ttl: 60_000 } };
let UsersController = class UsersController {
    constructor(usersService) {
        this.usersService = usersService;
    }
    register(dto) {
        return this.usersService.register(dto);
    }
    login(dto) {
        return this.usersService.login(dto);
    }
    refresh(dto) {
        return this.usersService.refresh(dto);
    }
    logout(dto) {
        return this.usersService.logout(dto);
    }
    getStats(userId) {
        return this.usersService.getStats(userId);
    }
    getProfile(userId) {
        return this.usersService.getProfile(userId);
    }
    updateProfile(userId, dto, avatar) {
        return this.usersService.updateProfile(userId, dto, avatar);
    }
    forgotPassword(dto) {
        return this.usersService.forgotPassword(dto);
    }
    verifyOtp(dto) {
        return this.usersService.verifyOtp(dto);
    }
    resetPassword(dto) {
        return this.usersService.resetPassword(dto);
    }
    changePassword(userId, sessionId, dto) {
        return this.usersService.changePassword(userId, sessionId, dto);
    }
    createAdmin(dto) {
        return this.usersService.createAdmin(dto);
    }
    findAll(query) {
        return this.usersService.findAll(query);
    }
    findUsers(type, query) {
        return this.usersService.findUsers(type, query);
    }
    findUserDetails(id, query) {
        return this.usersService.findUserDetails(id, query);
    }
    blockUser(id, dto) {
        return this.usersService.blockUser(id, dto);
    }
    deleteUser(id) {
        return this.usersService.deleteUser(id);
    }
};
__decorate([
    Public(),
    Post('register'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RegisterDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "register", null);
__decorate([
    Public(),
    Throttle(strict_throttle),
    Post('login'),
    HttpCode(HttpStatus.OK),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "login", null);
__decorate([
    Public(),
    Post('refresh'),
    HttpCode(HttpStatus.OK),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RefreshTokenDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "refresh", null);
__decorate([
    Public(),
    Post('logout'),
    HttpCode(HttpStatus.OK),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RefreshTokenDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "logout", null);
__decorate([
    ApiAuth(),
    Get('profile/stats'),
    __param(0, CurrentUser('sub')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getStats", null);
__decorate([
    ApiAuth(),
    Get('profile'),
    __param(0, CurrentUser('sub')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getProfile", null);
__decorate([
    ApiAuth(),
    Patch('profile'),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: UpdateProfileDto }),
    UseInterceptors(FileInterceptor('avatar', imageUploadOptions)),
    __param(0, CurrentUser('sub')),
    __param(1, Body()),
    __param(2, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateProfileDto, Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "updateProfile", null);
__decorate([
    Public(),
    Throttle(strict_throttle),
    Post('forgot-password'),
    HttpCode(HttpStatus.OK),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ForgotPasswordDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "forgotPassword", null);
__decorate([
    Public(),
    Throttle(strict_throttle),
    Post('verify-otp'),
    HttpCode(HttpStatus.OK),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [VerifyOtpDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "verifyOtp", null);
__decorate([
    Public(),
    Throttle(strict_throttle),
    Post('reset-password'),
    HttpCode(HttpStatus.OK),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ResetPasswordDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "resetPassword", null);
__decorate([
    ApiAuth(),
    Patch('change-password'),
    __param(0, CurrentUser('sub')),
    __param(1, CurrentUser('sid')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, ChangePasswordDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "changePassword", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN),
    Post('admin/create'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateAdminDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "createAdmin", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN),
    Get('admin/list'),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryAdminDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findAll", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Get('list/:type'),
    ApiParam({ name: 'type', enum: [Role.CUSTOMER, Role.GUEST] }),
    __param(0, Param('type', new ParseEnumPipe({ CUSTOMER: Role.CUSTOMER, GUEST: Role.GUEST }))),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, QueryAdminDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findUsers", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Get('list/guestORcustomer/details/:id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, QueryUserOrdersDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findUserDetails", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Patch('block/:id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, BlockUserDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "blockUser", null);
__decorate([
    ApiAuth(Role.SUPER_ADMIN, Role.ADMIN),
    Delete('delete/:id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "deleteUser", null);
UsersController = __decorate([
    ApiTags('Users'),
    Controller('auth'),
    __metadata("design:paramtypes", [UsersService])
], UsersController);
export { UsersController };
//# sourceMappingURL=users.controller.js.map