import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationQueryDto } from '@/common/dto/pagination-query.dto';
import { LandingPageStatus } from '../landing-page.constants';

export class QueryLandingPageDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Title or slug' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @ApiPropertyOptional({ enum: LandingPageStatus })
  @IsOptional()
  @IsEnum(LandingPageStatus)
  status?: LandingPageStatus;
}
