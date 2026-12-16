import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsNumberString,
  IsString,
  Length,
  MaxLength,
  MinLength,
  IsEnum,
} from 'class-validator';


export enum varify_type {
  PASSWORD = 'password',
  EMAIL = 'email',
  PHONE = 'phone',
}

export class ForgotPasswordDto {
  @ApiProperty({ example: 'customer@gmail.com' })
  @IsEmail()
  email: string;
}

export class VerifyOtpDto extends ForgotPasswordDto {
  @ApiProperty({ example: '123456' })
  @IsNumberString()
  @Length(6, 6)
  otp: string;
  @ApiProperty({
    enum: varify_type,
    example: varify_type.PASSWORD,
  })
  @IsEnum(varify_type)
  type: varify_type;
}

export class ResetPasswordDto {
  @ApiProperty({ description: 'resetToken returned by /auth/verify-otp' })
  @IsString()
  @IsNotEmpty()
  token: string;

  @ApiProperty({ example: '12345678' })
  @IsString()
  @MinLength(6)
  @MaxLength(64)
  password: string;

  @ApiProperty({ example: '12345678' })
  @IsString()
  confirm_password: string;
}

export class ChangePasswordDto {
  @ApiProperty({ example: '12345678' })
  @IsString()
  @IsNotEmpty()
  current_password: string;

  @ApiProperty({ example: '12345678' })
  @IsString()
  @MinLength(6)
  @MaxLength(64)
  new_password: string;

  @ApiProperty({ example: 'NewSecret@123' })
  @IsString()
  confirm_password: string;
}
