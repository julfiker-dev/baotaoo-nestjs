import type { Logger } from '@nestjs/common';
import type { Sequelize } from 'sequelize-typescript';
export declare function addMissingColumns(sequelize: Sequelize, logger: Logger): Promise<void>;
