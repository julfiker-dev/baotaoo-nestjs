import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { FlashSaleModule } from '@/modules/flash-sale/flash-sale.module';
import { ProductVariant } from '@/modules/products/models/product-variant.model';
import { Product } from '@/modules/products/models/product.model';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { Cart } from './models/cart.model';

@Module({
  imports: [SequelizeModule.forFeature([Cart, Product, ProductVariant]), FlashSaleModule],
  controllers: [CartController],
  providers: [CartService],
  exports: [CartService],
})
export class CartModule {}
