import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({ example: 'Julfiker Islam' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({ example: '01741703755' })
  @IsOptional()
  @Matches(/^\+?[0-9]{7,15}$/, {
    message: 'phone must be a valid phone number',
  })
  phone?: string;

  @ApiPropertyOptional({ example: 'khansama' })
  @IsOptional()
  @IsString()
  address?: string;

  /** Swagger-only: the file itself is read via @UploadedFile(). */
  @ApiPropertyOptional({ type: 'string', format: 'binary' })
  avatar?: unknown;
}
