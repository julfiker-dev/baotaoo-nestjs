import { Inject, Logger, Module, type OnModuleInit } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { databaseConfig } from '@/config/configuration';
import { addMissingColumns } from './add-missing-columns';

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      inject: [databaseConfig.KEY],
      useFactory: (db: ConfigType<typeof databaseConfig>) => ({
        dialect: 'mysql',
        host: db.host,
        port: db.port,
        username: db.username,
        password: db.password,
        database: db.name,
        autoLoadModels: true,
        // Schema sync runs in DatabaseModule.onModuleInit (columns first, then tables + indexes).
        synchronize: false,
        logging: db.logging ? console.log : false,
        timezone: '+00:00',
        dialectOptions: {
          decimalNumbers: true,
          ...(db.ssl && { ssl: { rejectUnauthorized: false } }),
        },
        define: {
          underscored: true,
          timestamps: true,
          charset: 'utf8mb4',
          collate: 'utf8mb4_unicode_ci',
        },
        pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
      }),
    }),
  ],
})
export class DatabaseModule implements OnModuleInit {
  private readonly logger = new Logger('DatabaseSync');

  constructor(
    private readonly sequelize: Sequelize,
    @Inject(databaseConfig.KEY) private readonly db: ConfigType<typeof databaseConfig>,
  ) {}

  /**
   * DB_SYNC=true → schema brought up to date on start:
   * 1. new model columns added to existing tables (an index may need them)
   * 2. sync() → missing tables + missing indexes
   * Never changes or drops anything. A failure is logged, the server still starts.
   */
  async onModuleInit() {
    if (!this.db.synchronize) return;
    try {
      await addMissingColumns(this.sequelize, this.logger);
      await this.sequelize.sync();
    } catch (error) {
      const { message, stack } = error as Error;
      this.logger.error(`Database sync failed: ${message}`, stack);
    }
  }
}
