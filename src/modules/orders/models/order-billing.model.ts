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
import { Order } from './order.model';

/**
 * Buyer info + delivery address of one order (1:1 with `orders`).
 * Guest order → the only info about the buyer (its `email` is used to create the user on accept).
 * Customer order → the delivery address used for this order.
 */
@Table({
  tableName: 'order_billings',
  underscored: true,
  indexes: [
    { name: 'order_billings_order_id_unique', unique: true, fields: ['order_id'] },
    { name: 'order_billings_email_idx', fields: ['email'] },
    { name: 'order_billings_phone_idx', fields: ['phone'] },
  ],
})
export class OrderBilling extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Order)
  @Column({ type: DataType.INTEGER, allowNull: false })
  order_id: number;

  @BelongsTo(() => Order, { foreignKey: 'order_id', onDelete: 'CASCADE' })
  order?: any;

  @Column({ type: DataType.STRING(255), allowNull: false })
  name: string;

  /** 11 digits, "01XXXXXXXXX" */
  @Column({ type: DataType.STRING(20), allowNull: false })
  phone: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  email: string;

  @Column({ type: DataType.STRING(500), allowNull: false })
  address: string;

  /** dhaka | chattogram | rajshahi | khulna | barishal | sylhet | rangpur | mymensingh */
  @Column({ type: DataType.STRING(50), allowNull: false })
  division: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  district: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  thana: string;

  @Column(DataType.TEXT)
  note: string | null;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
