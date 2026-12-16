import { BadRequestException } from '@nestjs/common';
const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const imageFileFilter = (_req, file, callback) => {
    if (!IMAGE_MIME_TYPES.includes(file.mimetype)) {
        return callback(new BadRequestException({
            message: 'Invalid file type',
            errors: [
                {
                    field: file.fieldname,
                    message: `Allowed types: ${IMAGE_MIME_TYPES.join(', ')}`,
                },
            ],
        }), false);
    }
    callback(null, true);
};
export const imageUploadOptions = {
    limits: { fileSize: MAX_IMAGE_SIZE, files: 1 },
    fileFilter: imageFileFilter,
};
export const MAX_IMAGE_FILES = 40;
export const multiImageUploadOptions = {
    limits: { fileSize: MAX_IMAGE_SIZE, files: MAX_IMAGE_FILES },
    fileFilter: imageFileFilter,
};
//# sourceMappingURL=file-upload.util.js.map