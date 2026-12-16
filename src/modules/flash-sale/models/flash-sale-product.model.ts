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


@Table({
  tableName: 'flash_sale_products',
  underscored: true,
  indexes: [
    {
      name: 'flash_sale_products_product_unique',
      unique: true,
      fields: ['product_id'],
    },
  ],
})
export class FlashSaleProduct extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Product)
  @Column({ type: DataType.INTEGER, allowNull: false })
  product_id: number;

  @BelongsTo(() => Product, { foreignKey: 'product_id', onDelete: 'CASCADE' })
  product?: Product;

  @Column(DataType.DECIMAL(12, 2))
  offer_price: number | null;

  @Column(DataType.DECIMAL(12, 2))
  offer: number | null;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
