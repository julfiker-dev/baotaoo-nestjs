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
import { PaymentMethod, PaymentStatus } from '../order.constants';
import { Order } from './order.model';

/**
 * One payment of an order (1:n with `orders`).
 * COD → one row "unpaid", set to "paid" after delivery.
 * bKash / online → a failed try and a retry are separate rows.
 */
@Table({
  tableName: 'order_payments',
  underscored: true,
  indexes: [
    { name: 'order_payments_order_id_idx', fields: ['order_id'] },
    { name: 'order_payments_status_idx', fields: ['status'] },
  ],
})
export class OrderPayment extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Order)
  @Column({ type: DataType.INTEGER, allowNull: false })
  order_id: number;

  @BelongsTo(() => Order, { foreignKey: 'order_id', onDelete: 'CASCADE' })
  order?: any;

  /** cod | bkash | online */
  @Column({
    type: DataType.ENUM(...Object.values(PaymentMethod)),
    allowNull: false,
    defaultValue: PaymentMethod.COD,
  })
  method: PaymentMethod;

  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false })
  amount: number;

  /** unpaid | paid | failed | refunded */
  @Column({
    type: DataType.ENUM(...Object.values(PaymentStatus)),
    allowNull: false,
    defaultValue: PaymentStatus.UNPAID,
  })
  status: PaymentStatus;

  /** bKash / gateway transaction id */
  @Column(DataType.STRING(100))
  transaction_id: string | null;

  @Column(DataType.DATE)
  paid_at: Date | null;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
