var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var AllExceptionsFilter_1;
import { Catch, HttpException, HttpStatus, Logger, } from '@nestjs/common';
import { ForeignKeyConstraintError, UniqueConstraintError, ValidationError as SequelizeValidationError, } from 'sequelize';
let AllExceptionsFilter = AllExceptionsFilter_1 = class AllExceptionsFilter {
    constructor() {
        this.logger = new Logger(AllExceptionsFilter_1.name);
    }
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const { statusCode, message, errors } = this.normalize(exception);
        if (statusCode >= 500) {
            this.logger.error(`${request.method} ${request.url} → ${message}`, exception instanceof Error ? exception.stack : undefined);
        }
        response.status(statusCode).json({
            success: false,
            statusCode,
            message,
            errors,
            path: request.url,
            timestamp: new Date().toISOString(),
        });
    }
    normalize(exception) {
        if (exception instanceof HttpException) {
            const statusCode = exception.getStatus();
            const res = exception.getResponse();
            if (typeof res === 'string') {
                return { statusCode, message: res, errors: [] };
            }
            const body = res;
            const message = Array.isArray(body.message)
                ? body.message.join(', ')
                : (body.message ?? exception.message);
            return { statusCode, message, errors: body.errors ?? [] };
        }
        if (exception instanceof UniqueConstraintError) {
            return {
                statusCode: HttpStatus.CONFLICT,
                message: 'Duplicate value',
                errors: exception.errors.map((e) => ({
                    field: e.path ?? 'unknown',
                    message: `${e.path} already exists`,
                })),
            };
        }
        if (exception instanceof ForeignKeyConstraintError) {
            return {
                statusCode: HttpStatus.CONFLICT,
                message: 'Related resource constraint failed',
                errors: [],
            };
        }
        if (exception instanceof SequelizeValidationError) {
            return {
                statusCode: HttpStatus.BAD_REQUEST,
                message: 'Validation failed',
                errors: exception.errors.map((e) => ({
                    field: e.path ?? 'unknown',
                    message: e.message,
                })),
            };
        }
        return {
            statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Internal server error',
            errors: [],
        };
    }
};
AllExceptionsFilter = AllExceptionsFilter_1 = __decorate([
    Catch()
], AllExceptionsFilter);
export { AllExceptionsFilter };
//# sourceMappingURL=all-exceptions.filter.js.map