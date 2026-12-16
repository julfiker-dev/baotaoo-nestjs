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

/** Background gradient of the hero slide on the storefront. */
export enum HeroTone {
  EMERALD = 'emerald',
  AMBER = 'amber',
  ROSE = 'rose',
}

@Table({
  tableName: 'banners',
  underscored: true,
  indexes: [{ name: 'banners_is_active_idx', fields: ['is_active'] }],
})
export class Banner extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  image: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  eyebrow: string;

  @Column({ type: DataType.STRING(150), allowNull: false })
  title: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  text: string;

  @Column({ type: DataType.STRING(60), allowNull: false })
  cta: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  href: string;

  @Column({
    type: DataType.ENUM(...Object.values(HeroTone)),
    allowNull: false,
    defaultValue: HeroTone.EMERALD,
  })
  tone: HeroTone;

  @Column({ allowNull: false, defaultValue: true })
  is_active: boolean;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
