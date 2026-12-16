import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsEmail,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateNewsletterDto {
  @ApiProperty({ example: 'customer@gmail.com' })
  @IsEmail()
  @MaxLength(255)
  email: string;

  @ApiPropertyOptional({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;
}

export class CreateAllNewsletterDto {
  @ApiProperty({ example: ['customer1@gmail.com', 'customer2@gmail.com'] })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMaxSize(1000)
  @IsEmail({}, { each: true })
  @MaxLength(255, { each: true })
  emails: string[];
}
