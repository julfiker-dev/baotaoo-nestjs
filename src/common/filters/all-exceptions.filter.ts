import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import {
  ForeignKeyConstraintError,
  UniqueConstraintError,
  ValidationError as SequelizeValidationError,
} from 'sequelize';
import type { FieldError } from '@/common/interfaces/api-response.interface';

interface NormalizedError {
  statusCode: number;
  message: string;
  errors: FieldError[];
}

/** Single place that shapes every error response: `{ success: false, statusCode, message, errors, path, timestamp }`. */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { statusCode, message, errors } = this.normalize(exception);

    if (statusCode >= 500) {
      this.logger.error(
        `${request.method} ${request.url} → ${message}`,
        exception instanceof Error ? exception.stack : undefined,
      );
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

  private normalize(exception: unknown): NormalizedError {
    if (exception instanceof HttpException) {
      const statusCode = exception.getStatus();
      const res = exception.getResponse();
      if (typeof res === 'string') {
        return { statusCode, message: res, errors: [] };
      }
      const body = res as { message?: string | string[]; errors?: FieldError[] };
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
}
