import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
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
import {
  ParseNullableNumber,
  ParseBoolean,
  ParseJson,
} from '@/common/utils/form-data.util';
import { StockStatus } from '../product.constants';
import { VariationDto } from './product-variation.dto';

export class CreateProductDto {
  @ApiProperty({ example: 'LG gram Laptop - 13.3 inch Full HD Display' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({
    example: 'Ultra-light 13.3 inch laptop with all-day battery.',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  short_description?: string;

  @ApiPropertyOptional({ example: '<p>Rich text HTML</p>' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    type: 'string',
    example: '[1,3,4]',
    description: 'Category ids — one product can be in many categories',
  })
  @ParseJson()
  @IsArray()
  @ArrayMinSize(1)
  @IsInt({ each: true })
  category_ids: number[];

  @ApiPropertyOptional({
    type: 'string',
    example: '[2,5]',
    description: 'Related product ids (JSON array or comma separated)',
  })
  @ParseJson()
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  related_product_ids?: number[];

  @ApiPropertyOptional({ example: 5, description: 'Empty = no brand' })
  @ParseNullableNumber()
  @IsOptional()
  @IsInt()
  @Min(1)
  brand_id?: number | null;

  @ApiProperty({ example: 85000 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9_999_999_999)
  purchase_price: number;

  @ApiProperty({ example: 99000 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9_999_999_999)
  selling_price: number;

  @ApiPropertyOptional({
    example: 10,
    description:
      'Discount in % (0-100); empty = no offer. offer_price is calculated from it',
  })
  @ParseNullableNumber()
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(100)
  offer?: number | null;

  @ApiPropertyOptional({ example: 24, default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;

  @ApiPropertyOptional({ enum: StockStatus, default: StockStatus.IN_STOCK })
  @IsOptional()
  @IsEnum(StockStatus)
  stock_status?: StockStatus;

  @ApiPropertyOptional({
    example: true,
    default: true,
    description: 'Status: active / inactive',
  })
  @ParseBoolean()
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  @ApiPropertyOptional({
    type: 'string',
    description:
      'JSON array, e.g. [{"name":"Size","type":"text","values":[{"label":"L","variants":{"selling_price":40,"offer":10,"stock":5}}]}]',
  })
  @ParseJson(VariationDto)
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  variations?: VariationDto[];

  @ApiPropertyOptional({
    type: 'array',
    items: { type: 'string', format: 'binary' },
  })
  images?: unknown;
}
