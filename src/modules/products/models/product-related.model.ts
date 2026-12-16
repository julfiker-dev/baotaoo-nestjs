import {
  Column,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Product } from './product.model';

@Table({ tableName: 'product_related', underscored: true, timestamps: false })
export class ProductRelated extends Model {
  @PrimaryKey
  @ForeignKey(() => Product)
  @Column(DataType.INTEGER)
  product_id: number;

  @PrimaryKey
  @ForeignKey(() => Product)
  @Column(DataType.INTEGER)
  related_product_id: number;
}
