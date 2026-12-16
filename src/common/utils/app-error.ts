import { UnprocessableEntityException } from '@nestjs/common';
import type { FieldError } from '@/common/interfaces/api-response.interface';

/** Business-rule failure with field-level details (HTTP 422). */
export function throwFieldError(message: string, errors: FieldError[] = []): never {
  throw new UnprocessableEntityException({ message, errors });
}
