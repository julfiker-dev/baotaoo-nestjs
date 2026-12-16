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
var StorageService_1;
import { Inject, Injectable, InternalServerErrorException, Logger, } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { compressImage } from "../../common/utils/image-compressor.util.js";
import { appConfig } from "../../config/configuration.js";
export const UPLOADS_ROOT = join(process.cwd(), 'uploads');
export const UPLOADS_PREFIX = '/uploads/';
let StorageService = StorageService_1 = class StorageService {
    constructor(app) {
        this.app = app;
        this.logger = new Logger(StorageService_1.name);
    }
    async upload(folder, file) {
        try {
            const dir = join(UPLOADS_ROOT, folder);
            await mkdir(dir, { recursive: true });
            const id = randomUUID().split('-').slice(2).join('-');
            const filename = `${id}${extname(file.originalname).toLowerCase()}`;
            await writeFile(join(dir, filename), await compressImage(file.buffer, file.mimetype));
            const key = `${folder}/${filename}`;
            return { url: `${this.app.url}${UPLOADS_PREFIX}${key}`, key };
        }
        catch (error) {
            this.logger.error(`Upload failed: ${error.message}`);
            throw new InternalServerErrorException('File upload failed');
        }
    }
    async remove(keyOrUrl) {
        if (!keyOrUrl)
            return;
        const key = keyOrUrl.includes(UPLOADS_PREFIX)
            ? keyOrUrl.split(UPLOADS_PREFIX).pop()
            : keyOrUrl;
        if (key.includes('..'))
            return;
        try {
            await unlink(join(UPLOADS_ROOT, key));
        }
        catch (error) {
            this.logger.warn(`Failed to remove "${key}": ${error.message}`);
        }
    }
};
StorageService = StorageService_1 = __decorate([
    Injectable(),
    __param(0, Inject(appConfig.KEY)),
    __metadata("design:paramtypes", [void 0])
], StorageService);
export { StorageService };
//# sourceMappingURL=storage.service.js.map