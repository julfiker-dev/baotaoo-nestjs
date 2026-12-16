import { ApiProperty, ApiPropertyOptional, OmitType } from '@nestjs/swagger';
import { IsEmail, IsIn, IsOptional, IsString, Matches } from 'class-validator';
import { Role } from '@/common/constants/role.enum';

export class RegisterDto {
  @ApiProperty({ example: 'Julfiker Islam' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'customer@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '12345678', minLength: 6 })
  @IsString()
  password: string;

  @ApiPropertyOptional({ example: '01741703755' })
  @IsOptional()
  @Matches(/^\+?[0-9]{7,15}$/, {
    message: 'phone must be a valid phone number',
  })
  phone?: string;


  @ApiPropertyOptional({ enum: [Role.CUSTOMER, Role.GUEST], default: Role.CUSTOMER })
  @IsOptional()
  @IsIn([Role.CUSTOMER, Role.GUEST])
  role?: Role.CUSTOMER | Role.GUEST;
}

export class CreateAdminDto extends OmitType(RegisterDto, ['role'] as const) {}
