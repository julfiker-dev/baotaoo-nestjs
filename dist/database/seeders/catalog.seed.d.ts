import type { INestApplicationContext, Logger } from '@nestjs/common';
export declare function resetCatalog(app: INestApplicationContext, logger: Logger): Promise<void>;
export declare function seedCatalog(app: INestApplicationContext, logger: Logger, adminId: number | null): Promise<void>;
