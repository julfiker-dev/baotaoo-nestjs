import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { FlashSaleModule } from '@/modules/flash-sale/flash-sale.module';
import { Product } from '@/modules/products/models/product.model';
import { Wishlist } from './models/wishlist.model';
import { WishlistController } from './wishlist.controller';
import { WishlistService } from './wishlist.service';

@Module({
  imports: [SequelizeModule.forFeature([Wishlist, Product]), FlashSaleModule],
  controllers: [WishlistController],
  providers: [WishlistService],
})
export class WishlistModule {}
