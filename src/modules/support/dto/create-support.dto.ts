import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';

/** Logged in → user_id + title + note | guest → name, email, phone + title + note */
export class CreateSupportDto {
  @ApiPropertyOptional({ example: 1, description: 'Logged in user id' })
  @IsOptional()
  @IsInt()
  @Min(1)
  user_id?: number;

  @ApiPropertyOptional({ example: 'Rahim Uddin', description: 'Required for guest' })
  @ValidateIf((dto: CreateSupportDto) => !dto.user_id)
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name?: string;

  @ApiPropertyOptional({ example: 'customer@gmail.com', description: 'Required for guest' })
  @ValidateIf((dto: CreateSupportDto) => !dto.user_id)
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @ApiPropertyOptional({ example: '01712345678', description: 'Required for guest' })
  @ValidateIf((dto: CreateSupportDto) => !dto.user_id)
  @Matches(/^01[3-9]\d{8}$/, { message: 'Enter a valid 11 digit number' })
  phone?: string;

  @ApiProperty({ example: 'Order issue' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @ApiProperty({ example: 'My order #12 has not arrived yet.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  note: string;
}
