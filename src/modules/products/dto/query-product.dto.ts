import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { PaginationQueryDto } from '@/common/dto/pagination-query.dto';
import { SectionStatus } from '../product.constants';
import { QueryBrandDto } from '@/modules/brands/dto/query-brand.dto';

/** Storefront list: search page filters + homepage sections. */
export class QueryProductDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Search by product name' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ example: 1, description: 'Category id (includes its subcategories)' })
  @IsOptional()
  @IsInt()
  @Min(1)
  category?: number;

  @ApiPropertyOptional({ example: 5, description: 'Brand id' })
  @IsOptional()
  @IsInt()
  @Min(1)
  brand?: number;

  @ApiPropertyOptional({ example: 100, description: 'On the shown price (offer_price, else selling_price)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  min_price?: number;

  @ApiPropertyOptional({ example: 1000, description: 'On the shown price (offer_price, else selling_price)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  max_price?: number;

  @ApiPropertyOptional({ enum: SectionStatus, description: 'Filter by homepage section' })
  @IsOptional()
  @IsEnum(SectionStatus)
  section_status?: SectionStatus;
}

export class QueryProductAdminDto extends QueryBrandDto {
  @ApiPropertyOptional({
    enum: SectionStatus,
    description: 'Filter by homepage section',
  })
  @IsOptional()
  @IsEnum(SectionStatus)
  section_status?: SectionStatus;
}
