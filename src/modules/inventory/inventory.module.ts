import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductVariant } from '@/modules/products/models/product-variant.model';
import { Product } from '@/modules/products/models/product.model';
import { InventoryController } from './inventory.controller';
import { InventoryService } from './inventory.service';

@Module({
  imports: [SequelizeModule.forFeature([Product, ProductVariant])],
  controllers: [InventoryController],
  providers: [InventoryService],
})
export class InventoryModule {}
