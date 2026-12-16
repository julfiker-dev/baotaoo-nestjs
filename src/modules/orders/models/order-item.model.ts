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
import { Product } from '@/modules/products/models/product.model';
import { Order } from './order.model';

/**
 * Same as a cart line (product + chosen variation values + quantity),
 * plus a copy of name / image / options / price at the time of the order.
 */
@Table({
  tableName: 'order_items',
  underscored: true,
  updatedAt: false,
  indexes: [{ name: 'order_items_order_id_idx', fields: ['order_id'] }],
})
export class OrderItem extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Order)
  @Column({ type: DataType.INTEGER, allowNull: false })
  order_id: number;

  @BelongsTo(() => Order, { foreignKey: 'order_id', onDelete: 'CASCADE' })
  order?: any;

  @ForeignKey(() => Product)
  @Column(DataType.INTEGER)
  product_id: number | null;

  @BelongsTo(() => Product, { foreignKey: 'product_id', onDelete: 'SET NULL' })
  product?: Product;

  /** Chosen variation value ids, "4,7" ("" = none) — same as the cart */
  @Column({ type: DataType.STRING(255), allowNull: false, defaultValue: '' })
  value_ids: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  quantity: number;

  // ───────────── copy at order time ─────────────
  @Column({ type: DataType.STRING(255), allowNull: false })
  name: string;

  @Column(DataType.STRING(255))
  slug: string | null;

  @Column(DataType.STRING(500))
  image: string | null;

  /** Chosen variations, ready to show, e.g. "color: M · size: 19" ("" = none) */
  @Column({ type: DataType.STRING(255), allowNull: false, defaultValue: '' })
  options: string;

  /** Unit price paid (offer price when there was an offer) */
  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false })
  price: number;

  /** Flash sale offer % when bought in a flash sale (null = normal price) */
  @Column(DataType.DECIMAL(5, 2))
  flash_offer: number | null;

  @CreatedAt
  created_at: Date;
}
