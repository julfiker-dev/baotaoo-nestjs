import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { ServiceResponse } from "../../common/interfaces/api-response.interface";
import { jwtConfig, mailConfig } from "../../config/configuration";
import { MailerService } from '@nestjs-modules/mailer';
import { StorageService } from "../../shared/storage/storage.service";
import type { LoginDto } from './dto/login.dto';
import type { RefreshTokenDto } from './dto/refresh-token.dto';
import { varify_type, type ChangePasswordDto, type ForgotPasswordDto, type ResetPasswordDto, type VerifyOtpDto } from './dto/password.dto';
import type { CreateAdminDto, RegisterDto } from './dto/register.dto';
import type { UpdateProfileDto } from './dto/update-profile.dto';
import type { BlockUserDto } from './dto/block-user.dto';
import type { QueryAdminDto } from './dto/query-admin.dto';
import type { QueryUserOrdersDto } from './dto/query-user-orders.dto';
import { User } from './models/user.model';
import { UserSession } from './models/user-session.model';
import { Role } from "../../common/constants/role.enum";
import { Order } from '../orders/models/order.model';
export declare class UsersService {
    private readonly userModel;
    private readonly sessionModel;
    private readonly orderModel;
    private readonly jwtService;
    private readonly mailerService;
    private readonly storageService;
    private readonly jwt;
    private readonly mail;
    constructor(userModel: typeof User, sessionModel: typeof UserSession, orderModel: typeof Order, jwtService: JwtService, mailerService: MailerService, storageService: StorageService, jwt: ConfigType<typeof jwtConfig>, mail: ConfigType<typeof mailConfig>);
    register(dto: RegisterDto): Promise<ServiceResponse<User>>;
    login(dto: LoginDto): Promise<{
        message: string;
        data: {
            tokenType: string;
            user: User | null;
            accessToken: string;
            refreshToken: string;
        };
    }>;
    refresh({ refreshToken }: RefreshTokenDto): Promise<{
        message: string;
        data: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
    logout({ refreshToken }: RefreshTokenDto): Promise<{
        message: string;
        data: null;
    }>;
    getStats(userId: string): Promise<{
        message: string;
        data: {
            total_orders: number;
            delivered: number;
            cancelled: number;
        };
    }>;
    getProfile(userId: string): Promise<ServiceResponse<User>>;
    updateProfile(userId: string, dto: UpdateProfileDto, avatar?: any): Promise<ServiceResponse<User>>;
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        message: string;
        data: {
            email: string;
        };
    }>;
    verifyOtp(dto: VerifyOtpDto): Promise<{
        message: string;
        data: {
            reset_token: string;
            type: varify_type;
        };
    } | {
        message: string;
        data?: undefined;
    } | undefined>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        message: string;
        data: null;
    }>;
    changePassword(userId: string, sessionId: number | undefined, dto: ChangePasswordDto): Promise<{
        message: string;
        data: null;
    }>;
    createAdmin(dto: CreateAdminDto): Promise<ServiceResponse<User>>;
    findAll(query: QueryAdminDto): Promise<{
        message: string;
        data: User[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findUsers(type: Role.CUSTOMER | Role.GUEST, query: QueryAdminDto): Promise<{
        message: string;
        data: User[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findUserDetails(id: number, { page, limit, search, status }: QueryUserOrdersDto): Promise<{
        message: string;
        data: {
            user: User;
            stats: {
                total_orders: number;
                delivered: number;
                cancelled: number;
                total_spent: number;
            };
            orders: Order[];
        };
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    blockUser(userId: number, dto: BlockUserDto): Promise<ServiceResponse<User>>;
    deleteUser(userId: number): Promise<{
        message: string;
        data: null;
    }>;
    private issueTokens;
    private verifyRefreshToken;
    private signToken;
}
