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

/** Single row (id = 1): when the flash sale runs and whether it is on. */
@Table({ tableName: 'flash_sales', underscored: true })
export class FlashSale extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.DATE, allowNull: false })
  start_at: Date;

  @Column({ type: DataType.DATE, allowNull: false })
  end_at: Date;

  @Column({ allowNull: false, defaultValue: false })
  is_active: boolean;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
