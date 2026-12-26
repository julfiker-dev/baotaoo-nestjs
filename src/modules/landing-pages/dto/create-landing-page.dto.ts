import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { LandingPageStatus, SLUG_PATTERN } from '../landing-page.constants';

/**
 * Keep the JSON exactly as sent. The global pipe's implicit conversion would turn
 * each block of `Record<string, unknown>[]` into a string ("[object Object]").
 */
const RawJson = () => Transform(({ obj, key }) => (obj as Record<string, unknown>)[key]);

export class CreateLandingPageDto {
  @ApiProperty({ example: 'Urban Runner night drop' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @ApiProperty({ example: 'urban-runner', description: 'baotaoo.com/<slug>' })
  @IsString()
  @MaxLength(160)
  @Matches(SLUG_PATTERN, { message: 'Use lowercase letters, numbers and single dashes, e.g. eid-offer' })
  slug: string;

  @ApiPropertyOptional({ enum: LandingPageStatus, default: LandingPageStatus.UNPUBLISHED })
  @IsOptional()
  @IsEnum(LandingPageStatus)
  status?: LandingPageStatus;

  @ApiPropertyOptional({ example: 'night' })
  @IsOptional()
  @IsString()
  @MaxLength(40)
  template?: string;

  @ApiPropertyOptional({ example: 12, nullable: true, description: 'null = sample product' })
  @IsOptional()
  @IsInt()
  @Min(1)
  product_id?: number | null;

  @ApiProperty({ example: { primary: '#F97316', bg: '#0E0E12', font: 'poppins', radius: 20 } })
  @IsObject()
  @RawJson()
  theme: Record<string, unknown>;

  @ApiProperty({ example: { name: 'Urban Runner', price: 3450, images: [] } })
  @IsObject()
  @RawJson()
  product_data: Record<string, unknown>;

  @ApiProperty({ example: [{ id: 'a1b2', type: 'hero', props: {}, style: {} }] })
  @IsArray()
  @ArrayMaxSize(100)
  @IsObject({ each: true })
  @RawJson()
  blocks: Record<string, unknown>[];
}

export class UpdateLandingPageDto extends PartialType(CreateLandingPageDto) {}

export class UpdateLandingPageStatusDto {
  @ApiProperty({ enum: LandingPageStatus })
  @IsEnum(LandingPageStatus)
  status: LandingPageStatus;
}
