import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { SectionStatus } from '../product.constants';

export class UpdateSectionStatusDto {
  @ApiProperty({ enum: SectionStatus, example: SectionStatus.EVERYDAY })
  @IsEnum(SectionStatus)
  section_status: SectionStatus;
}
