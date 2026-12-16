import Joi from 'joi';
export const envValidationSchema = Joi.object({
    NODE_ENV: Joi.string()
        .trim()
        .lowercase()
        .valid('development', 'production', 'test')
        .default('development'),
    PORT: Joi.number().port().default(5000),
    APP_URL: Joi.string().uri().default('http://localhost:5000'),
    CORS_ORIGINS: Joi.string().allow('').default(''),
    SWAGGER_ENABLED: Joi.boolean().default(true),
    DB_HOST: Joi.string().default('localhost'),
    DB_PORT: Joi.number().port().default(3306),
    DB_USERNAME: Joi.string().required(),
    DB_PASSWORD: Joi.string().allow('').default(''),
    DB_NAME: Joi.string().required(),
    DB_SSL: Joi.boolean().default(false),
    DB_SYNC: Joi.boolean().default(false),
    DB_LOGGING: Joi.boolean().default(false),
    JWT_SECRET: Joi.string().min(32).required(),
    JWT_ACCESS_TOKEN_EXPIRES_IN: Joi.string().default('15m'),
    JWT_REFRESH_TOKEN_EXPIRES_IN: Joi.string().default('30d'),
    JWT_RESET_EXPIRES_IN: Joi.string().default('15m'),
    OTP_EXPIRES_MINUTES: Joi.number().integer().min(1).default(10),
    FRONTEND_URL: Joi.string().uri().required(),
    MAIL_HOST: Joi.string().allow('').default(''),
    MAIL_PORT: Joi.number().port().default(587),
    MAIL_USER: Joi.string().allow('').default(''),
    MAIL_PASSWORD: Joi.string().allow('').default(''),
    MAIL_FROM: Joi.string().default('"Baotaoo" <no-reply@baotaoo.com>'),
});
//# sourceMappingURL=env.validation.js.map