var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Inject, Logger, Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { databaseConfig } from "../config/configuration.js";
import { addMissingColumns } from "./add-missing-columns.js";
let DatabaseModule = class DatabaseModule {
    constructor(sequelize, db) {
        this.sequelize = sequelize;
        this.db = db;
        this.logger = new Logger('DatabaseSync');
    }
    async onModuleInit() {
        if (!this.db.synchronize)
            return;
        try {
            await addMissingColumns(this.sequelize, this.logger);
            await this.sequelize.sync();
        }
        catch (error) {
            const { message, stack } = error;
            this.logger.error(`Database sync failed: ${message}`, stack);
        }
    }
};
DatabaseModule = __decorate([
    Module({
        imports: [
            SequelizeModule.forRootAsync({
                inject: [databaseConfig.KEY],
                useFactory: (db) => ({
                    dialect: 'mysql',
                    host: db.host,
                    port: db.port,
                    username: db.username,
                    password: db.password,
                    database: db.name,
                    autoLoadModels: true,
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
    }),
    __param(1, Inject(databaseConfig.KEY)),
    __metadata("design:paramtypes", [Sequelize, void 0])
], DatabaseModule);
export { DatabaseModule };
//# sourceMappingURL=database.module.js.map