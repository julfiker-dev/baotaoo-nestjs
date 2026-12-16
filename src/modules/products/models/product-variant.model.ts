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
import { StockStatus } from '../product.constants';


@Table({
  tableName: 'product_variants',
  underscored: true,
  indexes: [
    { name: 'product_variants_product_id_idx', fields: ['product_id'] },
    {
      name: 'product_variants_value_unique',
      unique: true,
      fields: ['variation_value_id'],
    },
  ],
})
export class ProductVariant extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  product_id: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  variation_value_id: number;

  @Column(DataType.DECIMAL(12, 2))
  purchase_price: number | null;

  @Column(DataType.DECIMAL(12, 2))
  selling_price: number | null;

  @Column(DataType.DECIMAL(12, 2))
  offer: number | null;

  @Column(DataType.DECIMAL(12, 2))
  offer_price: number | null;

  /** null = "Default Price" on → the main product's stock is used */
  @Column({ type: DataType.INTEGER, allowNull: true, defaultValue: null })
  stock: number | null;

  /** null = "Default Price" on → the main product's stock status is used */
  @Column({
    type: DataType.ENUM(...Object.values(StockStatus)),
    allowNull: true,
    defaultValue: null,
  })
  stock_status: StockStatus | null;

  @Column(DataType.STRING)
  image: string | null;

  @Column({ allowNull: false, defaultValue: false })
  default_price: boolean;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
