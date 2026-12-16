export declare enum varify_type {
    PASSWORD = "password",
    EMAIL = "email",
    PHONE = "phone"
}
export declare class ForgotPasswordDto {
    email: string;
}
export declare class VerifyOtpDto extends ForgotPasswordDto {
    otp: string;
    type: varify_type;
}
export declare class ResetPasswordDto {
    token: string;
    password: string;
    confirm_password: string;
}
export declare class ChangePasswordDto {
    current_password: string;
    new_password: string;
    confirm_password: string;
}
