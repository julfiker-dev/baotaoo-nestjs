import type { ConfigType } from '@nestjs/config';
import { appConfig } from "../../config/configuration";
export interface UploadResult {
    url: string;
    key: string;
}
export declare const UPLOADS_ROOT: string;
export declare const UPLOADS_PREFIX = "/uploads/";
export declare class StorageService {
    private readonly app;
    private readonly logger;
    constructor(app: ConfigType<typeof appConfig>);
    upload(folder: string, file: any): Promise<UploadResult>;
    remove(keyOrUrl?: string | null): Promise<void>;
}
