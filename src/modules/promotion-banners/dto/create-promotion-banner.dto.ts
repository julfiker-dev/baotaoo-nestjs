import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { ParseBoolean } from '@/common/utils/form-data.util';
import { BannerTone } from '../models/promotion-banner.model';

export class CreatePromotionBannerDto {
  @ApiPropertyOptional({ example: 'The Sneaker Edit' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  eyebrow?: string;

  @ApiProperty({ example: 'Start With\nthe Shoes.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @ApiPropertyOptional({ example: 'One standout pair. Plenty of ways to wear it.' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  text?: string;

  @ApiProperty({ example: 'Explore Sneakers' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  cta: string;

  @ApiProperty({ example: '/#sneakers' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  href: string;

  @ApiPropertyOptional({ enum: BannerTone, default: BannerTone.DARK })
  @IsOptional()
  @IsEnum(BannerTone)
  tone?: BannerTone;

  @ApiPropertyOptional({ example: true, default: true })
  @ParseBoolean()
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  @ApiProperty({ type: 'string', format: 'binary' })
  image?: unknown;
}

export class UpdatePromotionBannerDto extends PartialType(
  CreatePromotionBannerDto,
) {}
