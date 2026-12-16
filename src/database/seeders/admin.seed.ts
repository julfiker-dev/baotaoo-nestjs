import type { INestApplicationContext, Logger } from '@nestjs/common';
import { getModelToken } from '@nestjs/sequelize';
import bcrypt from 'bcryptjs';
import { Role } from '@/common/constants/role.enum';
import { User } from '@/modules/users/models/user.model';


export const SUPER_ADMINS = [
  { name: 'Super Admin', email: 'admin@baotaoo.com', password: 'admin123' },
  { name: 'Julfiker', email: 'julfiker755.bd@gmail.com', password: '@Julfiker' },
];
export async function seedAdmins(
  app: INestApplicationContext,
  logger: Logger,
): Promise<User[]> {
  const userModel = app.get<typeof User>(getModelToken(User));

  return Promise.all(
    SUPER_ADMINS.map(async ({ name, email, password }) => {
      const mail = email.toLowerCase();
      const existing = await userModel.findOne({ where: { email: mail } });
      if (existing) {
        logger.log(`Admin ${mail} already exists, skipping`);
        return existing;
      }
      const created = await userModel.create({
        name,
        email: mail,
        password: await bcrypt.hash(password, 10),
        role: Role.SUPER_ADMIN,
      });
      logger.log(`Admin ${mail} created`);
      return created;
    }),
  );
}
