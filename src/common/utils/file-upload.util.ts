import { BadRequestException } from '@nestjs/common';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';

const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

const imageFileFilter: MulterOptions['fileFilter'] = (_req, file, callback) => {
  if (!IMAGE_MIME_TYPES.includes(file.mimetype)) {
    return callback(
      new BadRequestException({
        message: 'Invalid file type',
        errors: [
          {
            field: file.fieldname,
            message: `Allowed types: ${IMAGE_MIME_TYPES.join(', ')}`,
          },
        ],
      }),
      false,
    );
  }
  callback(null, true);
};

/** Memory-storage multer options: images only, max 5 MB. StorageService persists the buffer. */
export const imageUploadOptions: MulterOptions = {
  limits: { fileSize: MAX_IMAGE_SIZE, files: 1 },
  fileFilter: imageFileFilter,
};

/** Same rules, for endpoints that take several images (product gallery + variant images). */
export const MAX_IMAGE_FILES = 40;
export const multiImageUploadOptions: MulterOptions = {
  limits: { fileSize: MAX_IMAGE_SIZE, files: MAX_IMAGE_FILES },
  fileFilter: imageFileFilter,
};
