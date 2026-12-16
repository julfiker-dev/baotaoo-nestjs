import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { getConnectionToken } from '@nestjs/sequelize';
import type { Sequelize } from 'sequelize-typescript';
import { AppModule } from '@/app.module';
import { addMissingColumns } from './add-missing-columns';

async function syncDatabase() {
  const logger = new Logger('DatabaseSync');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn', 'log'],
  });

  try {
    const sequelize = app.get<Sequelize>(getConnectionToken());
    logger.log('Synchronizing database models...');

    // columns first: an index in sync() may need a new column
    await addMissingColumns(sequelize, logger);
    await sequelize.sync();

    logger.log('Database synchronized successfully!');
  } catch (error) {
    logger.error('Failed to sync database:', error);
  } finally {
    await app.close();
  }
}

await syncDatabase();

