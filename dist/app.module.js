var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter.js";
import { JwtAuthGuard } from "./common/guards/jwt-auth.guard.js";
import { RolesGuard } from "./common/guards/roles.guard.js";
import { TransformInterceptor } from "./common/interceptors/transform.interceptor.js";
import configuration, { jwtConfig } from "./config/configuration.js";
import { envValidationSchema } from "./config/env.validation.js";
import { DatabaseModule } from "./database/database.module.js";
import { BannersModule } from "./modules/banners/banners.module.js";
import { BrandsModule } from "./modules/brands/brands.module.js";
import { CategoriesModule } from "./modules/categories/categories.module.js";
import { CartModule } from "./modules/cart/cart.module.js";
import { OrdersModule } from "./modules/orders/orders.module.js";
import { CommonModule } from "./modules/common/common.module.js";
import { DashboardModule } from "./modules/dashboard/dashboard.module.js";
import { FlashSaleModule } from "./modules/flash-sale/flash-sale.module.js";
import { InventoryModule } from "./modules/inventory/inventory.module.js";
import { LandingPagesModule } from "./modules/landing-pages/landing-pages.module.js";
import { NewsletterModule } from "./modules/newsletter/newsletter.module.js";
import { ProductsModule } from "./modules/products/products.module.js";
import { PromotionBannersModule } from "./modules/promotion-banners/promotion-banners.module.js";
import { SupportModule } from "./modules/support/support.module.js";
import { SettingsModule } from "./modules/settings/settings.module.js";
import { UsersModule } from "./modules/users/users.module.js";
import { VariationsModule } from "./modules/variations/variations.module.js";
import { WishlistModule } from "./modules/wishlist/wishlist.module.js";
import { MailModule } from "./shared/mail/mail.module.js";
import { StorageModule } from "./shared/storage/storage.module.js";
import { AppController } from "./app.controller.js";
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({
                isGlobal: true,
                cache: true,
                load: configuration,
                validationSchema: envValidationSchema,
            }),
            JwtModule.registerAsync({
                global: true,
                inject: [jwtConfig.KEY],
                useFactory: (jwt) => ({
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
            { provide: APP_GUARD, useClass: ThrottlerGuard },
            { provide: APP_GUARD, useClass: JwtAuthGuard },
            { provide: APP_GUARD, useClass: RolesGuard },
            { provide: APP_INTERCEPTOR, useClass: TransformInterceptor },
            { provide: APP_FILTER, useClass: AllExceptionsFilter },
        ],
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map