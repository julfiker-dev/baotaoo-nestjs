import { registerAs } from '@nestjs/config';

const toBool = (value: string | undefined, fallback = false) =>
  value === undefined ? fallback : value === 'true';

export const appConfig = registerAs('app', () => ({
  env: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  url: process.env.APP_URL ?? 'http://localhost:5000',
  corsOrigins: (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  swaggerEnabled: toBool(process.env.SWAGGER_ENABLED, true),
}));

export const databaseConfig = registerAs('database', () => ({
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3306),
  username: process.env.DB_USERNAME ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  name: process.env.DB_NAME ?? 'baotaoo_db',
  ssl: toBool(process.env.DB_SSL),
  synchronize: toBool(process.env.DB_SYNC),
  logging: toBool(process.env.DB_LOGGING),
}));

export const jwtConfig = registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET as string,
  accessTokenExpiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN as any,
  refreshTokenExpiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN as any,
  resetExpiresIn: process.env.JWT_RESET_EXPIRES_IN as any,
  otpExpiresMinutes: Number(process.env.OTP_EXPIRES_MINUTES) as any,
}));

export const mailConfig = registerAs('mail', () => ({
  url: process.env.FRONTEND_URL ?? '',
  host: process.env.MAIL_HOST ?? '',
  port: Number(process.env.MAIL_PORT ?? 587),
  user: process.env.MAIL_USER ?? '',
  password: process.env.MAIL_PASSWORD ?? '',
  from: process.env.MAIL_FROM ?? '"Baotaoo" <no-reply@baotaoo.com>',
}));

export default [appConfig, databaseConfig, jwtConfig, mailConfig];
