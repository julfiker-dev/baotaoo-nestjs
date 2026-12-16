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

@Table({
  tableName: 'brands',
  underscored: true,
  indexes: [
    { name: 'brands_name_unique', unique: true, fields: ['name'] },
    { name: 'brands_slug_unique', unique: true, fields: ['slug'] },
    { name: 'brands_is_active_idx', fields: ['is_active'] },
  ],
})
export class Brand extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  name: string;

  @Column
  slug?: string;

  @Column(DataType.STRING)
  logo?: string | null;

  @Column({defaultValue: true })
  is_active: boolean;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
