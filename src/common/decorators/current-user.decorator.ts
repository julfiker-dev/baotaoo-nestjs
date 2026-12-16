import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { AuthUser } from '@/common/interfaces/jwt-payload.interface';

/** `@CurrentUser()` → whole payload, `@CurrentUser('sub')` → user id. */
export const CurrentUser = createParamDecorator(
  (key: keyof AuthUser | undefined, ctx: ExecutionContext) => {
    const user = ctx.switchToHttp().getRequest<{ user: AuthUser }>().user;
    return key ? user?.[key] : user;
  },
);
