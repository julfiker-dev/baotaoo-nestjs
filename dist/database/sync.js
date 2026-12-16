import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { getConnectionToken } from '@nestjs/sequelize';
import { AppModule } from "../app.module.js";
import { addMissingColumns } from "./add-missing-columns.js";
async function syncDatabase() {
    const logger = new Logger('DatabaseSync');
    const app = await NestFactory.createApplicationContext(AppModule, {
        logger: ['error', 'warn', 'log'],
    });
    try {
        const sequelize = app.get(getConnectionToken());
        logger.log('Synchronizing database models...');
        await addMissingColumns(sequelize, logger);
        await sequelize.sync();
        logger.log('Database synchronized successfully!');
    }
    catch (error) {
        logger.error('Failed to sync database:', error);
    }
    finally {
        await app.close();
    }
}
await syncDatabase();
//# sourceMappingURL=sync.js.map