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
import { VariationType } from '@/modules/products/product.constants';
import { VariationValue } from './variation-value.model';

@Table({
  tableName: 'variations',
  underscored: true,
  indexes: [{ name: 'variations_name_unique', unique: true, fields: ['name'] }],
})
export class Variation extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.STRING(50), allowNull: false })
  name: string;

  @Column({
    type: DataType.ENUM(...Object.values(VariationType)),
    allowNull: false,
    defaultValue: VariationType.TEXT,
  })
  type: VariationType;

  @HasMany(() => VariationValue, {
    foreignKey: 'variation_id',
    onDelete: 'CASCADE',
  })
  values?: VariationValue[];

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
