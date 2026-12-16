import {
  AutoIncrement,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { User } from '@/modules/users/models/user.model';

export const SUPPORT_STATUS = ['pending', 'replied'] as const;
export type SupportStatus = (typeof SUPPORT_STATUS)[number];

/** One row = one help note. user_id → logged in user | null → guest (name, email, phone saved here). */
@Table({
  tableName: 'supports',
  underscored: true,
  indexes: [{ name: 'supports_user_id_idx', fields: ['user_id'] }],
})
export class Support extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: true })
  user_id: number | null;

  @BelongsTo(() => User, { foreignKey: 'user_id', onDelete: 'SET NULL' })
  user?: User;

  @Column({ type: DataType.STRING, allowNull: true })
  name: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  email: string | null;

  @Column({ type: DataType.STRING(20), allowNull: true })
  phone: string | null;

  @Column({ type: DataType.STRING(100), allowNull: false })
  title: string;

  @Column({ type: DataType.TEXT, allowNull: false })
  note: string;

  // pending → no reply yet | replied → admin sent a reply mail
  @Column({
    type: DataType.ENUM(...SUPPORT_STATUS),
    allowNull: false,
    defaultValue: 'pending',
  })
  status: SupportStatus;

  @Column({ type: DataType.TEXT, allowNull: true })
  reply: string | null;

  @Column({ type: DataType.DATE, allowNull: true })
  replied_at: Date | null;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
