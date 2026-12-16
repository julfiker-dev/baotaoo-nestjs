import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Role } from '@/common/constants/role.enum';
import { Roles } from './roles.decorator';

/** Documents bearer auth in Swagger and optionally restricts to roles. */
export const ApiAuth = (...roles: Role[]) =>
  applyDecorators(
    ApiBearerAuth(),
    ApiUnauthorizedResponse({ description: 'Missing or invalid token' }),
    ...(roles.length
      ? [Roles(...roles), ApiForbiddenResponse({ description: 'Forbidden' })]
      : []),
  );
