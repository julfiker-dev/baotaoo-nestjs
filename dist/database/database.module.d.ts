import { type OnModuleInit } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { Sequelize } from 'sequelize-typescript';
import { databaseConfig } from "../config/configuration";
export declare class DatabaseModule implements OnModuleInit {
    private readonly sequelize;
    private readonly db;
    private readonly logger;
    constructor(sequelize: Sequelize, db: ConfigType<typeof databaseConfig>);
    onModuleInit(): Promise<void>;
}
