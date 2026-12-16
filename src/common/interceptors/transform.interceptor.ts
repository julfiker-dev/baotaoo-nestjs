import {
  type CallHandler,
  type ExecutionContext,
  Injectable,
  type NestInterceptor,
} from '@nestjs/common';
import type { Response } from 'express';
import { map, type Observable } from 'rxjs';
import type {
  ApiResponse,
  ServiceResponse,
} from '@/common/interfaces/api-response.interface';

const isServiceResponse = (value: unknown): value is ServiceResponse<unknown> =>
  typeof value === 'object' &&
  value !== null &&
  'message' in value &&
  'data' in value;

/** Wraps every successful response in `{ success, statusCode, message, data, meta? }`. */
@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<unknown>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<unknown>> {
    const response = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      map((result) => {
        const body: ServiceResponse<unknown> = isServiceResponse(result)
          ? result
          : { message: 'Request successful', data: result };

        return {
          success: true,
          statusCode: response.statusCode,
          message: body.message,
          data: body.data ?? null,
          ...(body.meta && { meta: body.meta }),
        };
      }),
    );
  }
}
