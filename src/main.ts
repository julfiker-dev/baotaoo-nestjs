import { Logger } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { globalValidationPipe } from '@/common/pipes/validation.pipe';
import { appConfig } from '@/config/configuration';
import { UPLOADS_PREFIX, UPLOADS_ROOT } from '@/shared/storage/storage.service';

// An error nobody caught is logged, the server keeps running (Node would stop the process).
process.on('unhandledRejection', (reason) => {
  const error = reason instanceof Error ? reason : new Error(String(reason));
  Logger.error(`Unhandled rejection: ${error.message}`, error.stack, 'Process');
});
process.on('uncaughtException', (error) => {
  Logger.error(`Uncaught exception: ${error.message}`, error.stack, 'Process');
});

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const config = app.get<ConfigType<typeof appConfig>>(appConfig.KEY);

  // Swagger UI loads inline scripts/styles, so CSP is relaxed outside production.
  app.use(
    helmet({
      contentSecurityPolicy:
        process.env.NODE_ENV === 'production' ? undefined : false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  app.enableCors();
  // landing page designs are sent as JSON (photos are uploaded separately)
  app.useBodyParser('json', { limit: '2mb' });
  app.useGlobalPipes(globalValidationPipe);
  app.useStaticAssets(UPLOADS_ROOT, { prefix: UPLOADS_PREFIX });
  app.enableShutdownHooks();

  if (process.env.NODE_ENV !== 'production') {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('E-commerce API')
      .setVersion('1.0')
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('docs', app, document, {
      swaggerOptions: {
        tryItOutEnabled: true,
        persistAuthorization: true,
      },
    });
  }

  await app.listen(config.port);
  Logger.log(`Server running on ${config.url}`, 'Bootstrap');
  if (process.env.NODE_ENV !== 'production') {
    Logger.log(`Swagger docs on ${config.url}/docs`, 'Bootstrap');
  }
}
await bootstrap();
