import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '@/common/dto/pagination-query.dto';
import { OrderStatus } from '@/modules/orders/order.constants';

export class QueryUserOrdersDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Order no, e.g. SB10000012' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: OrderStatus })
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;
}
