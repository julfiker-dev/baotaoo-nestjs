import {
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { compressImage } from '@/common/utils/image-compressor.util';
import { appConfig } from '@/config/configuration';

export interface UploadResult {
  url: string;
  key: string;
}

export const UPLOADS_ROOT = join(process.cwd(), 'uploads');
export const UPLOADS_PREFIX = '/uploads/';


@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);

  constructor(
    @Inject(appConfig.KEY)
    private readonly app: ConfigType<typeof appConfig>,
  ) {}

  async upload(folder: string, file:any): Promise<UploadResult> {
    try {
      const dir = join(UPLOADS_ROOT, folder);
      await mkdir(dir, { recursive: true });

      // Last 3 UUID groups, e.g. "4e4b-86ed-35b5af98dd75.jpg" (74 random bits).
      const id = randomUUID().split('-').slice(2).join('-');
      const filename = `${id}${extname(file.originalname).toLowerCase()}`;
      // Images over 1 MB are compressed to ≤ 500 KB (never above 1000 KB).
      await writeFile(join(dir, filename), await compressImage(file.buffer, file.mimetype));

      const key = `${folder}/${filename}`;
      return { url: `${this.app.url}${UPLOADS_PREFIX}${key}`, key };
    } catch (error) {
      this.logger.error(`Upload failed: ${(error as Error).message}`);
      throw new InternalServerErrorException('File upload failed');
    }
  }

  /** Accepts either a key or a full URL produced by `upload()`. Never throws. */
  async remove(keyOrUrl?: string | null): Promise<void> {
    if (!keyOrUrl) return;
    const key = keyOrUrl.includes(UPLOADS_PREFIX)
      ? keyOrUrl.split(UPLOADS_PREFIX).pop()!
      : keyOrUrl;
    if (key.includes('..')) return;

    try {
      await unlink(join(UPLOADS_ROOT, key));
    } catch (error) {
      this.logger.warn(`Failed to remove "${key}": ${(error as Error).message}`);
    }
  }
}
