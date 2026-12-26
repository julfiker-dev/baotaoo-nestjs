import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { OrdersModule } from '@/modules/orders/orders.module';
import { Product } from '@/modules/products/models/product.model';
import { Setting } from '@/modules/settings/models/setting.model';
import { LandingPagesController } from './landing-pages.controller';
import { LandingPagesService } from './landing-pages.service';
import { LandingPage } from './models/landing-page.model';

@Module({
  imports: [
    SequelizeModule.forFeature([LandingPage, Product, Setting]),
    OrdersModule,
  ],
  controllers: [LandingPagesController],
  providers: [LandingPagesService],
})
export class LandingPagesModule {}
