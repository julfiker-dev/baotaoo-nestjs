import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Brand } from '@/modules/brands/models/brand.model';
import { Category } from '@/modules/categories/models/category.model';
import { Product } from '@/modules/products/models/product.model';
import { CommonController } from './common.controller';
import { CommonService } from './common.service';

@Module({
  imports: [SequelizeModule.forFeature([Brand, Category, Product])],
  controllers: [CommonController],
  providers: [CommonService],
})
export class CommonModule {}
