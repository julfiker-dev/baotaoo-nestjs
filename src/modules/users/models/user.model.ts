import {
  AutoIncrement,
  Column,
  CreatedAt,
  DataType,
  DeletedAt,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { Role } from '@/common/constants/role.enum';

export const USER_SECRET_FIELDS = [
  'password',
  'otp',
  'otp_expires_at',
] as const;

@Table({
  tableName: 'users',
  underscored: true,
  paranoid: true,
  defaultScope: { attributes: { exclude: [...USER_SECRET_FIELDS] } },
  scopes: { withSecrets: {} },
  indexes: [{ name: 'users_email_unique', unique: true, fields: ['email'] }],
})
export class User extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  name: string;

  @Column
  email: string;

  @Column(DataType.STRING)
  phone: string | null;

  @Column
  password: string;

  @Column(DataType.STRING)
  avatar: string | null;

  @Column({
    type: DataType.ENUM(...Object.values(Role)),
    defaultValue: Role.CUSTOMER,
  })
  role: Role;

  @Column({ defaultValue: true })
  is_active: boolean;

  @Column(DataType.STRING)
  otp: string | null;

  @Column(DataType.DATE)
  otp_expires_at: Date | null;

  @Column({ defaultValue: false })
  is_phone_verified: boolean;

  @Column({ defaultValue: false })
  is_email_verified: boolean;

  @Column(DataType.STRING)
  block_reason: string | null;

  @Column(DataType.STRING)
  address?: string | null;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;

  @DeletedAt
  deleted_at: Date | null;
}
