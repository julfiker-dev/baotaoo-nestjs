import { Body, Controller, Get, Param, ParseIntPipe, Patch, Query } from '@nestjs/common';
import { ApiNotFoundResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { AdjustStockDto } from './dto/adjust-stock.dto';
import { InventoryFilterDto, QueryInventoryDto } from './dto/query-inventory.dto';
import { InventoryService } from './inventory.service';

/** Admin only: product + variant stock — list, counts per level, add / remove stock. */
@ApiTags('Inventory')
@ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  findAll(@Query() query: QueryInventoryDto) {
    return this.inventoryService.findAll(query);
  }

  @Get('summary')
  summary(@Query() query: InventoryFilterDto) {
    return this.inventoryService.summary(query);
  }

  @Patch('products/:id/stock')
  @ApiParam({ name: 'id', example: '25' })
  @ApiNotFoundResponse({ description: 'Product not found' })
  adjustProduct(@Param('id', ParseIntPipe) id: number, @Body() dto: AdjustStockDto) {
    return this.inventoryService.adjustProduct(id, dto);
  }

  @Patch('variants/:id/stock')
  @ApiParam({ name: 'id', example: '28' })
  @ApiNotFoundResponse({ description: 'Variant not found' })
  adjustVariant(@Param('id', ParseIntPipe) id: number, @Body() dto: AdjustStockDto) {
    return this.inventoryService.adjustVariant(id, dto);
  }
}
