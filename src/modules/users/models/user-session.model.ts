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
import { User } from './user.model';

/** One row = one login (device). Holds the hash of its current refresh token. */
@Table({
  tableName: 'user_sessions',
  underscored: true,
  indexes: [{ name: 'user_sessions_user_id_idx', fields: ['user_id'] }],
})
export class UserSession extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  user_id: number;

  @BelongsTo(() => User, { foreignKey: 'user_id', onDelete: 'CASCADE' })
  user?: User;

  @Column({ type: DataType.STRING(64), allowNull: false })
  token_hash: string;

  @Column({ type: DataType.DATE, allowNull: false })
  expires_at: Date;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
