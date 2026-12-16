import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '@/common/dto/pagination-query.dto';

export class QueryVariationDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Search by variation name' })
  @IsOptional()
  @IsString()
  search?: string;
}
