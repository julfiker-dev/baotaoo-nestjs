import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsOptional, MaxLength, Min } from 'class-validator';

export class UpdateSettingDto {
  @ApiProperty({ example: 60, description: 'Delivery charge inside Dhaka' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  inside_dhaka: number;

  @ApiProperty({ example: 120, description: 'Delivery charge outside Dhaka' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  outside_dhaka: number;

  @ApiPropertyOptional({
    example: 'contact@example.com',
    maxLength: 254,
    nullable: true,
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(254)
  company_email?: string | null;
}
