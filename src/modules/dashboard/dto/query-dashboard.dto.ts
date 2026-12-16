import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional } from 'class-validator';

export class QueryDashboardDto {
  @ApiPropertyOptional({ example: '2026-11-01', description: 'Start date (YYYY-MM-DD, Dhaka time)' })
  @IsOptional()
  @IsDateString()
  from?: string;

  @ApiPropertyOptional({ example: '2026-11-30', description: 'End date (YYYY-MM-DD, Dhaka time, inclusive)' })
  @IsOptional()
  @IsDateString()
  to?: string;
}
