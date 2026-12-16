import type { Role } from "../constants/role.enum";
export declare const ApiAuth: (...roles: Role[]) => <TFunction extends Function, Y>(target: TFunction | object, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
