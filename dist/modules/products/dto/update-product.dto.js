var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional } from 'class-validator';
import { ParseJson } from "../../../common/utils/form-data.util.js";
import { CreateProductDto } from "./create-product.dto.js";
export class UpdateProductDto extends PartialType(CreateProductDto) {
}
__decorate([
    ApiPropertyOptional({
        type: 'string',
        example: '[3,4]',
        description: 'Gallery image ids to delete (JSON array or comma separated)',
    }),
    ParseJson(),
    IsOptional(),
    IsArray(),
    IsInt({ each: true }),
    __metadata("design:type", Array)
], UpdateProductDto.prototype, "remove_image_ids", void 0);
__decorate([
    ApiPropertyOptional({
        type: 'string',
        example: '[5,3,4]',
        description: 'Gallery image ids in their new order (new uploads go after these)',
    }),
    ParseJson(),
    IsOptional(),
    IsArray(),
    IsInt({ each: true }),
    __metadata("design:type", Array)
], UpdateProductDto.prototype, "image_order", void 0);
//# sourceMappingURL=update-product.dto.js.map