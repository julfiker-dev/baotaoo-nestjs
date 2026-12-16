import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { ParseJson } from '@/common/utils/form-data.util';
import { VariationValueDto } from '@/modules/products/dto/product-variation.dto';
import { VariationType } from '@/modules/products/product.constants';

export class CreateVariationDto {
  @ApiProperty({ example: 'Size' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name: string;

  @ApiProperty({ enum: VariationType, example: VariationType.TEXT })
  @IsEnum(VariationType)
  type: VariationType;

  @ApiProperty({
    type: 'string',
    example: '[{"label":"S"},{"label":"M"},{"label":"L"}]',
    description:
      'JSON array. Color type → `color` on every value. Image type → upload `value_image_{index}` ' +
      '(on update, send the stored url in `image` to keep it).',
  })
  @ParseJson(VariationValueDto)
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  values: VariationValueDto[];
}
