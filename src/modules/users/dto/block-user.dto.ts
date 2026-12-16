import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength, IsIn } from 'class-validator';

export class BlockUserDto {
  @ApiProperty({ example: 'Spam / fake orders' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  block_reason: string;

  @ApiProperty({ example: 'block' })
  @IsString()
  @IsIn(['block', 'unblock'])
  type: string;
}
