import { ApiPropertyOptional, IntersectionType } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { PaginationQueryDto } from '@/common/dto/pagination-query.dto';
import { LOW_STOCK_THRESHOLD } from '@/modules/products/product.constants';
import { StockLevel } from '../inventory.constants';

/** search + low_limit — used by the summary, and by the list (with page / limit / level) */
export class InventoryFilterDto {
  @ApiPropertyOptional({ description: 'Product id ("25" or "#25") or product name', example: '25' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @ApiPropertyOptional({
    default: LOW_STOCK_THRESHOLD,
    description: 'Stock under this number is "low stock"',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(1_000_000)
  low_limit: number = LOW_STOCK_THRESHOLD;
}

export class QueryInventoryDto extends IntersectionType(PaginationQueryDto, InventoryFilterDto) {
  @ApiPropertyOptional({ enum: StockLevel, default: StockLevel.ALL })
  @IsOptional()
  @IsEnum(StockLevel)
  level: StockLevel = StockLevel.ALL;
}
