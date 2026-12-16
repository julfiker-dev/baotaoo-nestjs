import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '@/common/dto/pagination-query.dto';
import { SUPPORT_STATUS, type SupportStatus } from '../models/support.model';

export class QuerySupportDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Search by name, email, phone or title' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: SUPPORT_STATUS, description: 'Filter by status' })
  @IsOptional()
  @IsIn(SUPPORT_STATUS)
  status?: SupportStatus;
}
