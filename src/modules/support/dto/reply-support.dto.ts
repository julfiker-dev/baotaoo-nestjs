import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class ReplySupportDto {
  @ApiProperty({ example: 'Your order has been shipped and will arrive in 2 days.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  reply: string;
}
