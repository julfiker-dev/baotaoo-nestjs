import { type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';
import { type Observable } from 'rxjs';
import type { ApiResponse } from "../interfaces/api-response.interface";
export declare class TransformInterceptor<T> implements NestInterceptor<T, ApiResponse<unknown>> {
    intercept(context: ExecutionContext, next: CallHandler<T>): Observable<ApiResponse<unknown>>;
}
