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
  tableName: 'newsletters',
  underscored: true,
  indexes: [
    { name: 'newsletters_email_unique', unique: true, fields: ['email'] },
    { name: 'newsletters_is_active_idx', fields: ['is_active'] },
  ],
})
export class Newsletter extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  email: string;

  @Column({ defaultValue: true })
  is_active: boolean;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
