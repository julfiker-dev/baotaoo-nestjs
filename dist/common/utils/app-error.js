import { UnprocessableEntityException } from '@nestjs/common';
export function throwFieldError(message, errors = []) {
    throw new UnprocessableEntityException({ message, errors });
}
//# sourceMappingURL=app-error.js.map