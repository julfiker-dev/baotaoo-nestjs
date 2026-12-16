import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class ToggleWishlistDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  product_id: number;
}
