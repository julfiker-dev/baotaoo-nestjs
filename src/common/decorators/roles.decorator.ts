import { SetMetadata } from '@nestjs/common';
import { ROLES_KEY } from '@/common/constants/metadata-keys';
import type { Role } from '@/common/constants/role.enum';

export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
