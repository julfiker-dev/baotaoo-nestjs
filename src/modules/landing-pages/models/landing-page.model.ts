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
import { LandingPageStatus } from '../landing-page.constants';

/**
 * A product landing page made in the admin page builder.
 * The design is stored as JSON (theme + blocks) and drawn by the storefront.
 */
@Table({
  tableName: 'landing_pages',
  underscored: true,
  indexes: [
    { name: 'landing_pages_slug_unique', unique: true, fields: ['slug'] },
    { name: 'landing_pages_status_idx', fields: ['status'] },
    { name: 'landing_pages_product_id_idx', fields: ['product_id'] },
  ],
})
export class LandingPage extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.STRING(150), allowNull: false })
  title: string;

  /** baotaoo.com/<slug> */
  @Column({ type: DataType.STRING(160), allowNull: false })
  slug: string;

  @Column({
    type: DataType.ENUM(...Object.values(LandingPageStatus)),
    allowNull: false,
    defaultValue: LandingPageStatus.UNPUBLISHED,
  })
  status: LandingPageStatus;

  /** template the page started from (night, minimal, …), for the admin list */
  @Column({ type: DataType.STRING(40), allowNull: false, defaultValue: 'blank' })
  template: string;

  /** the product this page sells; null = sample product (not orderable yet) */
  @Column({ type: DataType.INTEGER, allowNull: true })
  product_id: number | null;

  /** colours, fonts, corner radius, button shape */
  @Column({ type: DataType.JSON, allowNull: false })
  theme: Record<string, unknown>;

  /** product shown on the page: name, photos, price, sizes, variations */
  @Column({ type: DataType.JSON, allowNull: false })
  product_data: Record<string, unknown>;

  /** page sections in order: { id, type, props, style, hidden? }[] */
  @Column({ type: DataType.JSON, allowNull: false })
  blocks: Record<string, unknown>[];

  /** orders placed through this page's order form */
  @Column({ type: DataType.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 })
  orders_count: number;

  @Column({ type: DataType.DATE, allowNull: true })
  published_at: Date | null;

  @Column({ type: DataType.INTEGER, allowNull: true })
  created_by: number | null;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
