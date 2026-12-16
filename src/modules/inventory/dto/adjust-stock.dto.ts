import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, Max, Min } from 'class-validator';
import { StockAdjustType } from '../inventory.constants';

export class AdjustStockDto {
  @ApiProperty({ enum: StockAdjustType, example: StockAdjustType.ADD })
  @IsEnum(StockAdjustType)
  type: StockAdjustType;

  @ApiProperty({ example: 10, minimum: 1 })
  @IsInt()
  @Min(1)
  @Max(1_000_000)
  quantity: number;
}
