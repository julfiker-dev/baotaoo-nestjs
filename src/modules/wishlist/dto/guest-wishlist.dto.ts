import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, IsArray, IsInt, Min } from 'class-validator';

export class GuestWishlistDto {
  @ApiProperty({ example: [3, 1, 7], description: 'Product ids saved in the browser (max 100)' })
  @IsArray()
  @ArrayMaxSize(100)
  @IsInt({ each: true })
  @Min(1, { each: true })
  product_ids: number[];
}
