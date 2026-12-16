export declare const appConfig: (() => {
    env: string;
    port: number;
    url: string;
    corsOrigins: string[];
    swaggerEnabled: boolean;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    env: string;
    port: number;
    url: string;
    corsOrigins: string[];
    swaggerEnabled: boolean;
}>;
export declare const databaseConfig: (() => {
    host: string;
    port: number;
    username: string;
    password: string;
    name: string;
    ssl: boolean;
    synchronize: boolean;
    logging: boolean;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    host: string;
    port: number;
    username: string;
    password: string;
    name: string;
    ssl: boolean;
    synchronize: boolean;
    logging: boolean;
}>;
export declare const jwtConfig: (() => {
    secret: string;
    accessTokenExpiresIn: any;
    refreshTokenExpiresIn: any;
    resetExpiresIn: any;
    otpExpiresMinutes: any;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    secret: string;
    accessTokenExpiresIn: any;
    refreshTokenExpiresIn: any;
    resetExpiresIn: any;
    otpExpiresMinutes: any;
}>;
export declare const mailConfig: (() => {
    url: string;
    host: string;
    port: number;
    user: string;
    password: string;
    from: string;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    url: string;
    host: string;
    port: number;
    user: string;
    password: string;
    from: string;
}>;
declare const _default: (((() => {
    env: string;
    port: number;
    url: string;
    corsOrigins: string[];
    swaggerEnabled: boolean;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    env: string;
    port: number;
    url: string;
    corsOrigins: string[];
    swaggerEnabled: boolean;
}>) | ((() => {
    host: string;
    port: number;
    username: string;
    password: string;
    name: string;
    ssl: boolean;
    synchronize: boolean;
    logging: boolean;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    host: string;
    port: number;
    username: string;
    password: string;
    name: string;
    ssl: boolean;
    synchronize: boolean;
    logging: boolean;
}>) | ((() => {
    secret: string;
    accessTokenExpiresIn: any;
    refreshTokenExpiresIn: any;
    resetExpiresIn: any;
    otpExpiresMinutes: any;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    secret: string;
    accessTokenExpiresIn: any;
    refreshTokenExpiresIn: any;
    resetExpiresIn: any;
    otpExpiresMinutes: any;
}>) | ((() => {
    url: string;
    host: string;
    port: number;
    user: string;
    password: string;
    from: string;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    url: string;
    host: string;
    port: number;
    user: string;
    password: string;
    from: string;
}>))[];
export default _default;
