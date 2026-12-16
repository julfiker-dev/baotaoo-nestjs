import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsHexColor,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { StockStatus, VariationType } from '../product.constants';

/** Price + stock of one variation value. */
export class VariantDto {
  @ApiPropertyOptional({
    example: true,
    default: false,
    description: '"Default Price" toggle: prices are taken from the product',
  })
  @IsOptional()
  @IsBoolean()
  default_price?: boolean;

  @ApiPropertyOptional({ example: 25, description: 'Empty = no price' })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9_999_999_999)
  purchase_price?: number | null;

  @ApiPropertyOptional({ example: 40, description: 'Empty = no price' })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9_999_999_999)
  selling_price?: number | null;

  @ApiPropertyOptional({
    example: 10,
    description: 'Discount in % (0-100); offer_price is calculated from it',
  })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(100)
  offer?: number | null;

  @ApiPropertyOptional({ example: 10, default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;

  @ApiPropertyOptional({ enum: StockStatus, default: StockStatus.IN_STOCK })
  @IsOptional()
  @IsEnum(StockStatus)
  stock_status?: StockStatus;

  @ApiPropertyOptional({
    description:
      'Update only: URL of the image already stored on this variant, to keep it. ' +
      'New images are uploaded as file field `variant_image_{variationIndex}_{valueIndex}`.',
  })
  @IsOptional()
  @IsString()
  image?: string;
}

export class VariationValueDto {
  @ApiProperty({ example: 'Grey' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  label: string;

  @ApiPropertyOptional({
    example: '#9ca3af',
    description: 'Required when type is "color"',
  })
  @IsOptional()
  @IsHexColor()
  color?: string;

  @ApiPropertyOptional({
    description:
      'URL of an image already stored (kept on update, or copied from a variation template). ' +
      'New images are uploaded as file field `value_image_{variationIndex}_{valueIndex}`.',
  })
  @IsOptional()
  @IsString()
  image?: string;

  @ApiPropertyOptional({
    type: () => VariantDto,
    description: 'Price + stock of this value',
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => VariantDto)
  variants?: VariantDto;
}

export class VariationDto {
  @ApiProperty({ example: 'Color' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name: string;

  @ApiProperty({ enum: VariationType, example: VariationType.COLOR })
  @IsEnum(VariationType)
  type: VariationType;

  @ApiPropertyOptional({
    example: true,
    default: false,
    description: 'true → customer must pick a value of this variation before add to cart / buy now',
  })
  @IsOptional()
  @IsBoolean()
  is_required?: boolean;

  @ApiProperty({ type: [VariationValueDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => VariationValueDto)
  values: VariationValueDto[];

  @ApiPropertyOptional({
    description:
      'Update only: URL of the size chart already stored, to keep it. ' +
      'New charts are uploaded as file field `size_chart_{variationIndex}`.',
  })
  @IsOptional()
  @IsString()
  size_chart?: string;
}
