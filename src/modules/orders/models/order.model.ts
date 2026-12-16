import {
  AutoIncrement,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  HasMany,
  HasOne,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { User } from '@/modules/users/models/user.model';
import { OrderStatus, OrderType, toOrderNo } from '../order.constants';
import { OrderBilling } from './order-billing.model';
import { OrderItem } from './order-item.model';
import { OrderPayment } from './order-payment.model';
import { OrderStatusHistory } from './order-status-history.model';

/**
 * One order = who ordered + totals + current status.
 * - customer → `user_id` is set (logged-in user)
 * - guest    → `user_id` is null; buyer info is in `order_billings`
 *              (when the order is accepted a user is created from the billing email → `user_id` is filled)
 */
@Table({
  tableName: 'orders',
  underscored: true,
  indexes: [
    { name: 'orders_status_idx', fields: ['status'] },
    { name: 'orders_user_id_idx', fields: ['user_id'] },
  ],
})
export class Order extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  /** Shown to customers, worked out from the id (not a column): id 12 → "SB10000012" */
  @Column(DataType.VIRTUAL)
  get order_no(): string {
    return toOrderNo(this.id);
  }

  /** Logged-in user; null for a guest order until it is accepted */
  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  user_id: number | null;

  @BelongsTo(() => User, { foreignKey: 'user_id', onDelete: 'SET NULL' })
  user?: User;

  /** How the order was placed (stays "guest" even after a user is created for it) */
  @Column({ type: DataType.ENUM(...Object.values(OrderType)), allowNull: false })
  type: OrderType;

  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false })
  subtotal: number;

  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false })
  delivery_charge: number;

  /** subtotal + delivery_charge (kept as a column to sort / filter by total) */
  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false })
  total: number;

  /** Current status: pending | accepted | packed | shipped | delivered | cancelled (history → `histories`) */
  @Column({
    type: DataType.ENUM(...Object.values(OrderStatus)),
    allowNull: false,
    defaultValue: OrderStatus.PENDING,
  })
  status: OrderStatus;

  // ───────────── relations ─────────────
  @HasOne(() => OrderBilling, { foreignKey: 'order_id', onDelete: 'CASCADE' })
  billing?: any;

  @HasMany(() => OrderPayment, { foreignKey: 'order_id', onDelete: 'CASCADE' })
  payments?: any;

  @HasMany(() => OrderItem, { foreignKey: 'order_id', onDelete: 'CASCADE' })
  items?: any;

  @HasMany(() => OrderStatusHistory, { foreignKey: 'order_id', onDelete: 'CASCADE' })
  histories?: any;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
