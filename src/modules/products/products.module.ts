import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { FlashSaleModule } from '@/modules/flash-sale/flash-sale.module';
import { Category } from '@/modules/categories/models/category.model';
import { Product } from './models/product.model';
import { ProductImage } from './models/product-image.model';
import { ProductRelated } from './models/product-related.model';
import { ProductVariant } from './models/product-variant.model';
import { ProductVariation } from './models/product-variation.model';
import { ProductVariationValue } from './models/product-variation-value.model';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

@Module({
  imports: [
    SequelizeModule.forFeature([
      Product,
      ProductImage,
      ProductVariation,
      ProductVariationValue,
      ProductVariant,
      ProductRelated,
      Category,
    ]),
    FlashSaleModule,
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
