import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Max, Min } from 'class-validator';

export class AddFlashSaleProductDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  product_id: number;

  @ApiProperty({ example: 15, description: 'Offer / discount in % (1-99)' })
  @IsNumber()
  @Min(1)
  @Max(99)
  offer: number;
}
