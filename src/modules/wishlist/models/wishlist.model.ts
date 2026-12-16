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
import { User } from '@/modules/users/models/user.model';

/** One row = one product saved by one user. */
@Table({
  tableName: 'wishlists',
  underscored: true,
  updatedAt: false,
  indexes: [
    {
      name: 'wishlists_user_product_unique',
      unique: true,
      fields: ['user_id', 'product_id'],
    },
  ],
})
export class Wishlist extends Model {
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

  @CreatedAt
  created_at: Date;
}
