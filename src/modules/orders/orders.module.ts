import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { CartModule } from '@/modules/cart/cart.module';
import { ProductVariant } from '@/modules/products/models/product-variant.model';
import { Product } from '@/modules/products/models/product.model';
import { Setting } from '@/modules/settings/models/setting.model';
import { User } from '@/modules/users/models/user.model';
import { OrderBilling } from './models/order-billing.model';
import { OrderItem } from './models/order-item.model';
import { OrderPayment } from './models/order-payment.model';
import { OrderStatusHistory } from './models/order-status-history.model';
import { Order } from './models/order.model';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

@Module({
  imports: [
    SequelizeModule.forFeature([
      Order,
      OrderItem,
      OrderBilling,
      OrderPayment,
      OrderStatusHistory,
      User,
      Setting,
      Product,
      ProductVariant,
    ]),
    CartModule,
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
  // landing pages place guest orders through the same flow
  exports: [OrdersService],
})
export class OrdersModule {}
