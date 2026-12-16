import {
  AutoIncrement,
  BelongsTo,
  BelongsToMany,
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { Brand } from '@/modules/brands/models/brand.model';
import { Category } from '@/modules/categories/models/category.model';
import { User } from '@/modules/users/models/user.model';
import { SectionStatus, StockStatus } from '../product.constants';
import { ProductImage } from './product-image.model';
import { ProductRelated } from './product-related.model';
import { ProductVariant } from './product-variant.model';
import { ProductVariation } from './product-variation.model';

@Table({
  tableName: 'products',
  underscored: true,
  paranoid: true,
  indexes: [
    { name: 'products_slug_unique', unique: true, fields: ['slug'] },
    { name: 'products_is_active_idx', fields: ['is_active'] },
    { name: 'products_brand_id_idx', fields: ['brand_id'] },
  ],
})
export class Product extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.STRING(255), allowNull: false })
  name: string;

  @Column(DataType.STRING(255))
  slug: string;

  @Column(DataType.TEXT)
  short_description: string | null;

  @Column(DataType.TEXT('medium'))
  description: string | null;

  @BelongsToMany(() => Category, {
    through: 'product_categories',
    foreignKey: 'product_id',
    otherKey: 'category_id',
  })
  categories?: Category[];


  @BelongsToMany(
    () => Product,
    () => ProductRelated,
    'product_id',
    'related_product_id',
  )
  related_products?: Product[];

  @ForeignKey(() => Brand)
  @Column(DataType.INTEGER)
  brand_id: number | null;

  @BelongsTo(() => Brand, { foreignKey: 'brand_id', onDelete: 'SET NULL' })
  brand?: Brand;

  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false, defaultValue: 0 })
  purchase_price: number;

  @Column({ type: DataType.DECIMAL(12, 2), allowNull: false })
  selling_price: number;

  @Column(DataType.DECIMAL(12, 2))
  offer_price: number | null;

  @Column(DataType.DECIMAL(12, 2))
  offer: number | null;

  @Column({ allowNull: false, defaultValue: 0 })
  stock: number;

  @Column({
    type: DataType.ENUM(...Object.values(StockStatus)),
    allowNull: false,
    defaultValue: StockStatus.IN_STOCK,
  })
  stock_status: StockStatus;

  @Column({ allowNull: false, defaultValue: true })
  is_active: boolean;

  @Column({
    type: DataType.ENUM(...Object.values(SectionStatus)),
    allowNull: false,
    defaultValue: SectionStatus.ALL,
  })
  section_status: SectionStatus;

  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  created_by: number | null;

  @BelongsTo(() => User, { foreignKey: 'created_by', onDelete: 'SET NULL' })
  creator?: User;

  @HasMany(() => ProductImage, {
    foreignKey: 'product_id',
    onDelete: 'CASCADE',
  })
  images?: ProductImage[];

  @HasMany(() => ProductVariation, {
    foreignKey: 'product_id',
    onDelete: 'CASCADE',
  })
  variations?: ProductVariation[];

  @HasMany(() => ProductVariant, {
    foreignKey: 'product_id',
    onDelete: 'CASCADE',
  })
  variants?: ProductVariant[];

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
