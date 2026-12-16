import {
  AutoIncrement,
  BelongsTo,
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

@Table({
  tableName: 'categories',
  underscored: true,
  indexes: [
    { name: 'categories_slug_unique', unique: true, fields: ['slug'] },
    { name: 'categories_parent_id_idx', fields: ['parent_id'] },
    { name: 'categories_is_active_idx', fields: ['is_active'] },
  ],
})
export class Category extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  name: string;

  @Column(DataType.STRING(120))
  slug: string;

  @Column(DataType.STRING)
  image: string | null;

  @Column({ allowNull: false, defaultValue: true })
  is_active: boolean;

  @ForeignKey(() => Category)
  @Column(DataType.INTEGER)
  parent_id: number | null;

  @BelongsTo(() => Category, { foreignKey: 'parent_id', onDelete: 'RESTRICT' })
  parent?: Category;

  @HasMany(() => Category, { foreignKey: 'parent_id', onDelete: 'RESTRICT' })
  children?: Category[];

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
