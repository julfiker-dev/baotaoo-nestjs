import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Newsletter } from '@/modules/newsletter/models/newsletter.model';
import { Product } from '@/modules/products/models/product.model';
import { Setting } from '@/modules/settings/models/setting.model';
import { FlashSaleController } from './flash-sale.controller';
import { FlashSaleService } from './flash-sale.service';
import { FlashSaleProduct } from './models/flash-sale-product.model';
import { FlashSale } from './models/flash-sale.model';

@Module({
  imports: [SequelizeModule.forFeature([FlashSale, FlashSaleProduct, Product, Newsletter, Setting])],
  controllers: [FlashSaleController],
  providers: [FlashSaleService],
  exports: [FlashSaleService],
})
export class FlashSaleModule {}
