import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Variation } from './models/variation.model';
import { VariationValue } from './models/variation-value.model';
import { VariationsController } from './variations.controller';
import { VariationsService } from './variations.service';

@Module({
  imports: [SequelizeModule.forFeature([Variation, VariationValue])],
  controllers: [VariationsController],
  providers: [VariationsService],
})
export class VariationsModule {}
