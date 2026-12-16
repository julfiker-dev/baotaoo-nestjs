import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Order } from '@/modules/orders/models/order.model';
import { OrderBilling } from '@/modules/orders/models/order-billing.model';
import { OrderItem } from '@/modules/orders/models/order-item.model';
import { Product } from '@/modules/products/models/product.model';
import { ProductVariant } from '@/modules/products/models/product-variant.model';
import { User } from '@/modules/users/models/user.model';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [SequelizeModule.forFeature([Order, OrderBilling, OrderItem, Product, ProductVariant, User])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
