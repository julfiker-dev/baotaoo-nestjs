import { getModelToken } from '@nestjs/sequelize';
import bcrypt from 'bcryptjs';
import { Role } from "../../common/constants/role.enum.js";
import { User } from "../../modules/users/models/user.model.js";
export const SUPER_ADMINS = [
    { name: 'Super Admin', email: 'admin@baotaoo.com', password: 'admin123' },
    { name: 'Julfiker', email: 'julfiker755.bd@gmail.com', password: '@Julfiker' },
];
export async function seedAdmins(app, logger) {
    const userModel = app.get(getModelToken(User));
    return Promise.all(SUPER_ADMINS.map(async ({ name, email, password }) => {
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
    }));
}
//# sourceMappingURL=admin.seed.js.map