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

export enum BannerTone {
  DARK = 'dark',
  LIGHT = 'light',
}

@Table({
  tableName: 'promotion_banners',
  underscored: true,
  indexes: [{ name: 'promotion_banners_is_active_idx', fields: ['is_active'] }],
})
export class PromotionBanner extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  image: string;

  @Column(DataType.STRING(100))
  eyebrow: string | null;

  @Column({ type: DataType.STRING(150), allowNull: false })
  title: string;

  @Column(DataType.STRING(255))
  text: string | null;

  @Column({ type: DataType.STRING(60), allowNull: false })
  cta: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  href: string;

  @Column({
    type: DataType.ENUM(...Object.values(BannerTone)),
    allowNull: false,
    defaultValue: BannerTone.DARK,
  })
  tone: BannerTone;

  @Column({ allowNull: false, defaultValue: true })
  is_active: boolean;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
