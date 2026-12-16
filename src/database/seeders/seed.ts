import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '@/app.module';
import { resetCatalog, seedCatalog } from './catalog.seed';
import { seedBanners } from './banner.seed';
import { seedPromotionBanners } from './promotion-banner.seed';
import { seedAdmins } from './admin.seed';

async function seed() {
  const logger = new Logger('Seeder');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn', 'log'],
  });

  try {
    const admins = await seedAdmins(app, logger);

    if (process.argv.includes('--fresh')) await resetCatalog(app, logger);
    // catalog products are created by the first super admin
    await seedCatalog(app, logger, admins[0].id);
    await seedBanners(app, logger);
    await seedPromotionBanners(app, logger);
  } finally {
    await app.close();
  }
}

await seed();
