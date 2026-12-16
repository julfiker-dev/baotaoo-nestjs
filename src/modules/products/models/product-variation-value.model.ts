import {
  AutoIncrement,
  Column,
  CreatedAt,
  DataType,
  HasOne,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { ProductVariant } from './product-variant.model';

@Table({
  tableName: 'product_variation_values',
  underscored: true,
  indexes: [
    {
      name: 'product_variation_values_variation_id_idx',
      fields: ['variation_id', 'sort_order'],
    },
  ],
})
export class ProductVariationValue extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  variation_id: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  label: string;

  @Column(DataType.STRING(20))
  color: string | null;

  @Column(DataType.STRING)
  image: string | null;

  @Column({ allowNull: false, defaultValue: 0 })
  sort_order: number;


  @HasOne(() => ProductVariant, {
    foreignKey: 'variation_value_id',
    onDelete: 'CASCADE',
  })
  variants?: ProductVariant;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
