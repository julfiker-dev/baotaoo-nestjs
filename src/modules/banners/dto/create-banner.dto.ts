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
import { HeroTone } from '../models/banner.model';

export class CreateBannerDto {
  @ApiProperty({ example: 'The Everyday Rotation' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  eyebrow: string;

  @ApiProperty({ example: 'Your Next Favourite Pair.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @ApiProperty({ example: 'Clean low-tops, retro shapes and bold silhouettes.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  text: string;

  @ApiProperty({ example: 'Shop Sneakers' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  cta: string;

  @ApiProperty({ example: '/#sneakers' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  href: string;

  @ApiPropertyOptional({ enum: HeroTone, default: HeroTone.EMERALD })
  @IsOptional()
  @IsEnum(HeroTone)
  tone?: HeroTone;

  @ApiPropertyOptional({ example: true, default: true })
  @ParseBoolean()
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  @ApiProperty({ type: 'string', format: 'binary' })
  image?: unknown;
}

export class UpdateBannerDto extends PartialType(CreateBannerDto) {}
