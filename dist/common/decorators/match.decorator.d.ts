import { type ValidationOptions } from 'class-validator';
export declare function Match(property: string, options?: ValidationOptions): (object: object, propertyName: string) => void;
