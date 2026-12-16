import { applyDecorators } from '@nestjs/common';
import { ApiBearerAuth, ApiForbiddenResponse, ApiUnauthorizedResponse, } from '@nestjs/swagger';
import { Roles } from "./roles.decorator.js";
export const ApiAuth = (...roles) => applyDecorators(ApiBearerAuth(), ApiUnauthorizedResponse({ description: 'Missing or invalid token' }), ...(roles.length
    ? [Roles(...roles), ApiForbiddenResponse({ description: 'Forbidden' })]
    : []));
//# sourceMappingURL=api-auth.decorator.js.map