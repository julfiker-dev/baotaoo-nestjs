var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, BelongsTo, BelongsToMany, Column, CreatedAt, DataType, ForeignKey, HasMany, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
import { Brand } from "../../brands/models/brand.model.js";
import { Category } from "../../categories/models/category.model.js";
import { User } from "../../users/models/user.model.js";
import { SectionStatus, StockStatus } from "../product.constants.js";
import { ProductImage } from "./product-image.model.js";
import { ProductRelated } from "./product-related.model.js";
import { ProductVariant } from "./product-variant.model.js";
import { ProductVariation } from "./product-variation.model.js";
let Product = class Product extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Product.prototype, "id", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false }),
    __metadata("design:type", String)
], Product.prototype, "name", void 0);
__decorate([
    Column(DataType.STRING(255)),
    __metadata("design:type", String)
], Product.prototype, "slug", void 0);
__decorate([
    Column(DataType.TEXT),
    __metadata("design:type", Object)
], Product.prototype, "short_description", void 0);
__decorate([
    Column(DataType.TEXT('medium')),
    __metadata("design:type", Object)
], Product.prototype, "description", void 0);
__decorate([
    BelongsToMany(() => Category, {
        through: 'product_categories',
        foreignKey: 'product_id',
        otherKey: 'category_id',
    }),
    __metadata("design:type", Array)
], Product.prototype, "categories", void 0);
__decorate([
    BelongsToMany(() => Product, () => ProductRelated, 'product_id', 'related_product_id'),
    __metadata("design:type", Array)
], Product.prototype, "related_products", void 0);
__decorate([
    ForeignKey(() => Brand),
    Column(DataType.INTEGER),
    __metadata("design:type", Object)
], Product.prototype, "brand_id", void 0);
__decorate([
    BelongsTo(() => Brand, { foreignKey: 'brand_id', onDelete: 'SET NULL' }),
    __metadata("design:type", Brand)
], Product.prototype, "brand", void 0);
__decorate([
    Column({ type: DataType.DECIMAL(12, 2), allowNull: false, defaultValue: 0 }),
    __metadata("design:type", Number)
], Product.prototype, "purchase_price", void 0);
__decorate([
    Column({ type: DataType.DECIMAL(12, 2), allowNull: false }),
    __metadata("design:type", Number)
], Product.prototype, "selling_price", void 0);
__decorate([
    Column(DataType.DECIMAL(12, 2)),
    __metadata("design:type", Object)
], Product.prototype, "offer_price", void 0);
__decorate([
    Column(DataType.DECIMAL(12, 2)),
    __metadata("design:type", Object)
], Product.prototype, "offer", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: 0 }),
    __metadata("design:type", Number)
], Product.prototype, "stock", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(StockStatus)),
        allowNull: false,
        defaultValue: StockStatus.IN_STOCK,
    }),
    __metadata("design:type", String)
], Product.prototype, "stock_status", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: true }),
    __metadata("design:type", Boolean)
], Product.prototype, "is_active", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(SectionStatus)),
        allowNull: false,
        defaultValue: SectionStatus.ALL,
    }),
    __metadata("design:type", String)
], Product.prototype, "section_status", void 0);
__decorate([
    ForeignKey(() => User),
    Column(DataType.INTEGER),
    __metadata("design:type", Object)
], Product.prototype, "created_by", void 0);
__decorate([
    BelongsTo(() => User, { foreignKey: 'created_by', onDelete: 'SET NULL' }),
    __metadata("design:type", User)
], Product.prototype, "creator", void 0);
__decorate([
    HasMany(() => ProductImage, {
        foreignKey: 'product_id',
        onDelete: 'CASCADE',
    }),
    __metadata("design:type", Array)
], Product.prototype, "images", void 0);
__decorate([
    HasMany(() => ProductVariation, {
        foreignKey: 'product_id',
        onDelete: 'CASCADE',
    }),
    __metadata("design:type", Array)
], Product.prototype, "variations", void 0);
__decorate([
    HasMany(() => ProductVariant, {
        foreignKey: 'product_id',
        onDelete: 'CASCADE',
    }),
    __metadata("design:type", Array)
], Product.prototype, "variants", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Product.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], Product.prototype, "updated_at", void 0);
Product = __decorate([
    Table({
        tableName: 'products',
        underscored: true,
        paranoid: true,
        indexes: [
            { name: 'products_slug_unique', unique: true, fields: ['slug'] },
            { name: 'products_is_active_idx', fields: ['is_active'] },
            { name: 'products_brand_id_idx', fields: ['brand_id'] },
        ],
    })
], Product);
export { Product };
//# sourceMappingURL=product.model.js.map