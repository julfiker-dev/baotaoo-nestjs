import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { CartItemDto, GuestCartDto, UpdateCartQuantityDto } from './dto/cart-item.dto';
import { CartService } from './cart.service';

@ApiTags('Cart')
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // ───────────── logged-in user (saved in the database) ─────────────
  @ApiAuth()
  @Get()
  findAll(@CurrentUser('sub') userId: string) {
    return this.cartService.findAll(Number(userId));
  }

  @ApiAuth()
  @Post()
  add(@CurrentUser('sub') userId: string, @Body() dto: CartItemDto) {
    return this.cartService.add(Number(userId), dto);
  }

  @ApiAuth()
  @Patch(':id')
  updateQuantity(
    @CurrentUser('sub') userId: string,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCartQuantityDto,
  ) {
    return this.cartService.updateQuantity(Number(userId), id, dto);
  }

  @ApiAuth()
  @Delete(':id')
  remove(@CurrentUser('sub') userId: string, @Param('id', ParseIntPipe) id: number) {
    return this.cartService.remove(Number(userId), id);
  }

  @ApiAuth()
  @Delete()
  clear(@CurrentUser('sub') userId: string) {
    return this.cartService.clear(Number(userId));
  }

  // ───────────── guest (items saved in the browser) ─────────────
  @Public()
  @Post('guest')
  @HttpCode(200)
  findGuest(@Body() dto: GuestCartDto) {
    return this.cartService.findGuest(dto);
  }
}
