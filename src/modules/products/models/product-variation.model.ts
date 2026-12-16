import {
  AutoIncrement,
  Column,
  CreatedAt,
  DataType,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { VariationType } from '../product.constants';
import { ProductVariationValue } from './product-variation-value.model';


@Table({
  tableName: 'product_variations',
  underscored: true,
  indexes: [
    {
      name: 'product_variations_product_id_idx',
      fields: ['product_id', 'sort_order'],
    },
  ],
})
export class ProductVariation extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  product_id: number;

  @Column({ type: DataType.STRING(50), allowNull: false })
  name: string;

  @Column({
    type: DataType.ENUM(...Object.values(VariationType)),
    allowNull: false,
    defaultValue: VariationType.TEXT,
  })
  type: VariationType;

  /** true → customer must pick a value of this variation before add to cart / buy now */
  @Column({ allowNull: false, defaultValue: false })
  is_required: boolean;

  @Column(DataType.STRING)
  size_chart: string | null;

  @Column({ allowNull: false, defaultValue: 0 })
  sort_order: number;

  @HasMany(() => ProductVariationValue, {
    foreignKey: 'variation_id',
    onDelete: 'CASCADE',
  })
  values?: ProductVariationValue[];

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
