import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { Public } from '@/common/decorators/public.decorator';
import type { AuthUser } from '@/common/interfaces/jwt-payload.interface';
import { CreateGuestOrderDto, CreateOrderDto } from './dto/create-order.dto';
import { QueryOrderDto, UpdateOrderStatusDto } from './dto/query-order.dto';
import { OrdersService } from './orders.service';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) { }

  // ───────────── logged-in user (items from the saved cart) ─────────────
  @ApiAuth()
  @Post()
  create(@CurrentUser('sub') userId: string, @Body() dto: CreateOrderDto) {
    return this.ordersService.create(Number(userId), dto);
  }

  @ApiAuth()
  @Get()
  findAll(@CurrentUser() user: AuthUser, @Query() query: QueryOrderDto) {
    return this.ordersService.findAll(user, query);
  }

  // ───────────── guest (items from the browser cart) ─────────────
  @Public()
  @Post('guest')
  createGuest(@Body() dto: CreateGuestOrderDto) {
    return this.ordersService.createGuest(dto);
  }

  // ───────────── admin ─────────────
  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Patch('admin/:id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('sub') adminId: string,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatus(id, Number(adminId), dto);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Delete('admin/:id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.remove(id);
  }

  // ───────────── logged-in user or admin (single order) ─────────────
  @ApiAuth()
  @Get(':id')
  findOne(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(user, id);
  }
}
