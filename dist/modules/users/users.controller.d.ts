import { Role } from "../../common/constants/role.enum";
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ChangePasswordDto, ForgotPasswordDto, ResetPasswordDto, VerifyOtpDto } from './dto/password.dto';
import { CreateAdminDto, RegisterDto } from './dto/register.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { BlockUserDto } from './dto/block-user.dto';
import { QueryAdminDto } from './dto/query-admin.dto';
import { QueryUserOrdersDto } from './dto/query-user-orders.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    register(dto: RegisterDto): Promise<import("../../common/interfaces/api-response.interface").ServiceResponse<import("./models/user.model").User>>;
    login(dto: LoginDto): Promise<{
        message: string;
        data: {
            tokenType: string;
            user: import("./models/user.model").User | null;
            accessToken: string;
            refreshToken: string;
        };
    }>;
    refresh(dto: RefreshTokenDto): Promise<{
        message: string;
        data: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
    logout(dto: RefreshTokenDto): Promise<{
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
    getProfile(userId: string): Promise<import("../../common/interfaces/api-response.interface").ServiceResponse<import("./models/user.model").User>>;
    updateProfile(userId: string, dto: UpdateProfileDto, avatar?: any): Promise<import("../../common/interfaces/api-response.interface").ServiceResponse<import("./models/user.model").User>>;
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
            type: import("./dto/password.dto").varify_type;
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
    createAdmin(dto: CreateAdminDto): Promise<import("../../common/interfaces/api-response.interface").ServiceResponse<import("./models/user.model").User>>;
    findAll(query: QueryAdminDto): Promise<{
        message: string;
        data: import("./models/user.model").User[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findUsers(type: Role.CUSTOMER | Role.GUEST, query: QueryAdminDto): Promise<{
        message: string;
        data: import("./models/user.model").User[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findUserDetails(id: number, query: QueryUserOrdersDto): Promise<{
        message: string;
        data: {
            user: import("./models/user.model").User;
            stats: {
                total_orders: number;
                delivered: number;
                cancelled: number;
                total_spent: number;
            };
            orders: import("../orders/models/order.model").Order[];
        };
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    blockUser(id: number, dto: BlockUserDto): Promise<import("../../common/interfaces/api-response.interface").ServiceResponse<import("./models/user.model").User>>;
    deleteUser(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
