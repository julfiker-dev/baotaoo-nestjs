import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsInt,
  IsOptional,
  Min,
  ValidateNested,
} from 'class-validator';

export class CartItemDto {
  @ApiProperty({ example: 2 })
  @IsInt()
  @Min(1)
  product_id: number;

  @ApiPropertyOptional({ example: [5, 8], description: 'Chosen variation value ids (one per variation)' })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsInt({ each: true })
  value_ids?: number[];

  @ApiProperty({ example: 2 })
  @IsInt()
  @Min(1)
  quantity: number;
}

export class UpdateCartQuantityDto {
  @ApiProperty({ example: 3 })
  @IsInt()
  @Min(1)
  quantity: number;
}

export class GuestCartDto {
  @ApiProperty({ type: [CartItemDto], description: 'Items saved in the browser (max 100)' })
  @IsArray()
  @ArrayMaxSize(100)
  @ValidateNested({ each: true })
  @Type(() => CartItemDto)
  items: CartItemDto[];
}
