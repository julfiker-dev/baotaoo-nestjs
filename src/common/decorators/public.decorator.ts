import { SetMetadata } from '@nestjs/common';
import { IS_PUBLIC_KEY } from '@/common/constants/metadata-keys';

/** Skips the global JwtAuthGuard for a route or controller. */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
