import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDateString } from 'class-validator';

export class UpdateFlashSaleDto {
  @ApiProperty({ example: '2026-11-21T00:00:00.000Z' })
  @IsDateString()
  start_at: string;

  @ApiProperty({ example: '2026-11-21T23:59:00.000Z' })
  @IsDateString()
  end_at: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  is_active: boolean;
}
