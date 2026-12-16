import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { GuestWishlistDto } from './dto/guest-wishlist.dto';
import { ToggleWishlistDto } from './dto/toggle-wishlist.dto';
import { WishlistService } from './wishlist.service';

@ApiTags('Wishlist')
@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  // ───────────── logged-in user (saved in the database) ─────────────
  @ApiAuth()
  @Get()
  findAll(@CurrentUser('sub') userId: string) {
    return this.wishlistService.findAll(Number(userId));
  }

  @ApiAuth()
  @Post('toggle')
  toggle(@CurrentUser('sub') userId: string, @Body() dto: ToggleWishlistDto) {
    return this.wishlistService.toggle(Number(userId), dto);
  }

  // ───────────── guest (ids saved in the browser) ─────────────
  @Public()
  @Post('guest')
  @HttpCode(200)
  findGuest(@Body() dto: GuestWishlistDto) {
    return this.wishlistService.findGuest(dto);
  }
}
