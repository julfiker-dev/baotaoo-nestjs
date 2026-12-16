import {
  AutoIncrement,
  Column,
  CreatedAt,
  DataType,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';

export const SETTINGS_ID = 1;

/** Single row (id = SETTINGS_ID): site settings, e.g. delivery charges. */
@Table({ tableName: 'settings', underscored: true })
export class Setting extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false, defaultValue: 0 })
  inside_dhaka: number;

  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false, defaultValue: 0 })
  outside_dhaka: number;

  @Column({ type: DataType.STRING(254), allowNull: true })
  company_email: string | null;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
