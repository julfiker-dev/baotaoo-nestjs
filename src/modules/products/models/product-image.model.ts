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

/** Gallery image. The association + FK (ON DELETE CASCADE) is declared on Product. */
@Table({
  tableName: 'product_images',
  underscored: true,
  indexes: [
    {
      name: 'product_images_product_id_idx',
      fields: ['product_id', 'sort_order'],
    },
  ],
})
export class ProductImage extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  product_id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  url: string;

  @Column({ allowNull: false, defaultValue: 0 })
  sort_order: number;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
