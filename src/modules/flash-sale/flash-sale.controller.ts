import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { PaginationQueryDto } from '@/common/dto/pagination-query.dto';
import { Public } from '@/common/decorators/public.decorator';
import { AddFlashSaleProductDto } from './dto/add-flash-sale-product.dto';
import { UpdateFlashSaleDto } from './dto/update-flash-sale.dto';
import { FlashSaleService } from './flash-sale.service';

@ApiTags('Flash Sale')
@Controller('flash-sale')
export class FlashSaleController {
  constructor(private readonly flashSaleService: FlashSaleService) {}

  // ───────────── storefront ─────────────
  @Public()
  @Get()
  findPublic() {
    return this.flashSaleService.findPublic();
  }

  // ───────────── admin ─────────────
  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('admin')
  findAdmin(@Query() query: PaginationQueryDto) {
    return this.flashSaleService.findAdmin(query);
  }

  @Public()
  @Get('settings')
  findSettings() {
    return this.flashSaleService.findSettings();
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Put('settings')
  saveSettings(@Body() dto: UpdateFlashSaleDto) {
    return this.flashSaleService.saveSettings(dto);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Post('products')
  addProduct(@Body() dto: AddFlashSaleProductDto) {
    return this.flashSaleService.addProduct(dto);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Delete('products/:productId')
  removeProduct(@Param('productId', ParseIntPipe) productId: number) {
    return this.flashSaleService.removeProduct(productId);
  }
}
