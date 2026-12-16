import { type ClassConstructor } from 'class-transformer';
export declare const ParseJson: (cls?: ClassConstructor<object>) => PropertyDecorator;
export declare const ParseBoolean: () => PropertyDecorator;
export declare const ParseNullableNumber: () => PropertyDecorator;
