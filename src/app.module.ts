import { Module } from '@nestjs/common';
import { ConfigModule, type ConfigType } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AllExceptionsFilter } from '@/common/filters/all-exceptions.filter';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { TransformInterceptor } from '@/common/interceptors/transform.interceptor';
import configuration, { jwtConfig } from '@/config/configuration';
import { envValidationSchema } from '@/config/env.validation';
import { DatabaseModule } from '@/database/database.module';
import { BannersModule } from '@/modules/banners/banners.module';
import { BrandsModule } from '@/modules/brands/brands.module';
import { CategoriesModule } from '@/modules/categories/categories.module';
import { CartModule } from '@/modules/cart/cart.module';
import { OrdersModule } from '@/modules/orders/orders.module';
import { CommonModule } from '@/modules/common/common.module';
import { DashboardModule } from '@/modules/dashboard/dashboard.module';
import { FlashSaleModule } from '@/modules/flash-sale/flash-sale.module';
import { InventoryModule } from '@/modules/inventory/inventory.module';
import { LandingPagesModule } from '@/modules/landing-pages/landing-pages.module';
import { NewsletterModule } from '@/modules/newsletter/newsletter.module';
import { ProductsModule } from '@/modules/products/products.module';
import { PromotionBannersModule } from '@/modules/promotion-banners/promotion-banners.module';
import { SupportModule } from '@/modules/support/support.module';
import { SettingsModule } from '@/modules/settings/settings.module';
import { UsersModule } from '@/modules/users/users.module';
import { VariationsModule } from '@/modules/variations/variations.module';
import { WishlistModule } from '@/modules/wishlist/wishlist.module';
import { MailModule } from '@/shared/mail/mail.module';
import { StorageModule } from '@/shared/storage/storage.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: configuration,
      validationSchema: envValidationSchema,
    }),
    // Global so the global JwtAuthGuard and UsersService can inject JwtService.
    JwtModule.registerAsync({
      global: true,
      inject: [jwtConfig.KEY],
      useFactory: (jwt: ConfigType<typeof jwtConfig>) => ({
        secret: jwt.secret,
      }),
    }),
    ThrottlerModule.forRoot([{ name: 'default', ttl: 60_000, limit: 100 }]),
    DatabaseModule,
    MailModule,
    StorageModule,
    UsersModule,
    BrandsModule,
    CategoriesModule,
    ProductsModule,
    InventoryModule,
    VariationsModule,
    NewsletterModule,
    PromotionBannersModule,
    BannersModule,
    WishlistModule,
    CartModule,
    OrdersModule,
    FlashSaleModule,
    SupportModule,
    SettingsModule,
    CommonModule,
    DashboardModule,
    LandingPagesModule,
  ],
  controllers: [AppController],
  providers: [
    // Order matters: rate limit → authenticate → authorize.
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_INTERCEPTOR, useClass: TransformInterceptor },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
  ],
})
export class AppModule {}
