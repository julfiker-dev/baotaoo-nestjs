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
import { Product } from '@/modules/products/models/product.model';
import { User } from '@/modules/users/models/user.model';

/** One row = one product + chosen variation values (with its quantity) in one user's cart. */
@Table({
  tableName: 'carts',
  underscored: true,
  indexes: [
    {
      name: 'carts_user_product_values_unique',
      unique: true,
      fields: ['user_id', 'product_id', 'value_ids'],
    },
  ],
})
export class Cart extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  user_id: number;

  @BelongsTo(() => User, { foreignKey: 'user_id', onDelete: 'CASCADE' })
  user?: User;

  @ForeignKey(() => Product)
  @Column({ type: DataType.INTEGER, allowNull: false })
  product_id: number;

  @BelongsTo(() => Product, { foreignKey: 'product_id', onDelete: 'CASCADE' })
  product?: Product;

  /** Chosen variation value ids, sorted and comma separated ("4,7"); "" = no variations */
  @Column({ type: DataType.STRING(255), allowNull: false, defaultValue: '' })
  value_ids: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 1 })
  quantity: number;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
