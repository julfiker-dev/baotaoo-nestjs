import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from "../../app.module.js";
import { resetCatalog, seedCatalog } from "./catalog.seed.js";
import { seedBanners } from "./banner.seed.js";
import { seedPromotionBanners } from "./promotion-banner.seed.js";
import { seedAdmins } from "./admin.seed.js";
async function seed() {
    const logger = new Logger('Seeder');
    const app = await NestFactory.createApplicationContext(AppModule, {
        logger: ['error', 'warn', 'log'],
    });
    try {
        const admins = await seedAdmins(app, logger);
        if (process.argv.includes('--fresh'))
            await resetCatalog(app, logger);
        await seedCatalog(app, logger, admins[0].id);
        await seedBanners(app, logger);
        await seedPromotionBanners(app, logger);
    }
    finally {
        await app.close();
    }
}
await seed();
//# sourceMappingURL=seed.js.map