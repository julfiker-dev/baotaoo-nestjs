import { BadRequestException, ValidationPipe, } from '@nestjs/common';
const flatten = (errors, parent = '') => errors.flatMap((error) => {
    const field = parent ? `${parent}.${error.property}` : error.property;
    const own = Object.values(error.constraints ?? {}).map((message) => ({
        field,
        message,
    }));
    return [...own, ...flatten(error.children ?? [], field)];
});
export const globalValidationPipe = new ValidationPipe({
    whitelist: true,
    transform: true,
    transformOptions: { enableImplicitConversion: true },
    exceptionFactory: (errors) => new BadRequestException({
        message: 'Validation failed',
        errors: flatten(errors),
    }),
});
//# sourceMappingURL=validation.pipe.js.map