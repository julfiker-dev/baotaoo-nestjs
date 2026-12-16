import { Role } from "../../../common/constants/role.enum";
export declare class RegisterDto {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role?: Role.CUSTOMER | Role.GUEST;
}
declare const CreateAdminDto_base: import("@nestjs/common").Type<Omit<RegisterDto, "role">>;
export declare class CreateAdminDto extends CreateAdminDto_base {
}
export {};
