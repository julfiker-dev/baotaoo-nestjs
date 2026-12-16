export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/** What services return; the TransformInterceptor wraps it into ApiResponse. */
export interface ServiceResponse<T> {
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiResponse<T> extends ServiceResponse<T> {
  success: true;
  statusCode: number;
}

export interface FieldError {
  field: string;
  message: string;
}
