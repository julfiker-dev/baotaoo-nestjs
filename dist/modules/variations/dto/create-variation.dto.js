var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsEnum, IsNotEmpty, IsString, MaxLength, ValidateNested, } from 'class-validator';
import { ParseJson } from "../../../common/utils/form-data.util.js";
import { VariationValueDto } from "../../products/dto/product-variation.dto.js";
import { VariationType } from "../../products/product.constants.js";
export class CreateVariationDto {
}
__decorate([
    ApiProperty({ example: 'Size' }),
    IsString(),
    IsNotEmpty(),
    MaxLength(50),
    __metadata("design:type", String)
], CreateVariationDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ enum: VariationType, example: VariationType.TEXT }),
    IsEnum(VariationType),
    __metadata("design:type", String)
], CreateVariationDto.prototype, "type", void 0);
__decorate([
    ApiProperty({
        type: 'string',
        example: '[{"label":"S"},{"label":"M"},{"label":"L"}]',
        description: 'JSON array. Color type → `color` on every value. Image type → upload `value_image_{index}` ' +
            '(on update, send the stored url in `image` to keep it).',
    }),
    ParseJson(VariationValueDto),
    IsArray(),
    ArrayMinSize(1),
    ValidateNested({ each: true }),
    __metadata("design:type", Array)
], CreateVariationDto.prototype, "values", void 0);
//# sourceMappingURL=create-variation.dto.js.map