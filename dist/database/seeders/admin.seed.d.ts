import type { INestApplicationContext, Logger } from '@nestjs/common';
import { User } from "../../modules/users/models/user.model";
export declare const SUPER_ADMINS: {
    name: string;
    email: string;
    password: string;
}[];
export declare function seedAdmins(app: INestApplicationContext, logger: Logger): Promise<User[]>;
