import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { PromotionBanner } from './models/promotion-banner.model';
import { PromotionBannersController } from './promotion-banners.controller';
import { PromotionBannersService } from './promotion-banners.service';

@Module({
  imports: [SequelizeModule.forFeature([PromotionBanner])],
  controllers: [PromotionBannersController],
  providers: [PromotionBannersService],
})
export class PromotionBannersModule {}
