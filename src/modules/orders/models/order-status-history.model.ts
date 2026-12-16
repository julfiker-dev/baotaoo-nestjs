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
} from 'sequelize-typescript';
import { User } from '@/modules/users/models/user.model';
import { OrderStatus } from '../order.constants';
import { Order } from './order.model';

/**
 * One row = the order reached a status (1:n with `orders`).
 * The first row is "pending" when the order is placed; every admin change adds a row.
 * Replaces the old `timeline` JSON + `cancel_reason` columns.
 */
@Table({
  tableName: 'order_status_histories',
  underscored: true,
  updatedAt: false,
  indexes: [{ name: 'order_status_histories_order_id_idx', fields: ['order_id'] }],
})
export class OrderStatusHistory extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Order)
  @Column({ type: DataType.INTEGER, allowNull: false })
  order_id: number;

  @BelongsTo(() => Order, { foreignKey: 'order_id', onDelete: 'CASCADE' })
  order?: any;

  /** pending | accepted | packed | shipped | delivered | cancelled */
  @Column({ type: DataType.ENUM(...Object.values(OrderStatus)), allowNull: false })
  status: OrderStatus;

  /** Reason / note (required when cancelled) */
  @Column(DataType.TEXT)
  note: string | null;

  /** Admin who changed it; null for the first "pending" row (placed by the customer / guest) */
  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  changed_by: number | null;

  @BelongsTo(() => User, { foreignKey: 'changed_by', onDelete: 'SET NULL' })
  changer?: User;

  /** When the status was reached */
  @CreatedAt
  created_at: Date;
}
